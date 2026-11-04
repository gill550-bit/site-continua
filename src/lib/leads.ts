import { z } from "zod";
import { content, FORM_ACCESS_KEY, WEBHOOK_LEADS } from "@/content";
import { getUtm } from "@/lib/tracking";

const e = content.contato.form.erros;

export const leadSchema = z.object({
  nome: z.string().trim().min(2, e.nome),
  whatsapp: z.string().refine((v) => /^\d{10,11}$/.test(v.replace(/\D/g, "")), e.whatsapp),
  voceE: z.enum(["sindico", "administradora", "empresa", "outro"], {
    errorMap: () => ({ message: e.voceE }),
  }),
  motivo: z.enum(["facilities", "adequacoes", "novas-implantacoes", "projetos", "outro"], {
    errorMap: () => ({ message: e.motivo }),
  }),
  email: z.string().trim().email(e.email).or(z.literal("")),
  mensagem: z.string().trim().max(1000).optional().default(""),
  consentimento: z.literal(true, { errorMap: () => ({ message: e.consentimento }) }),
  // honeypot: humanos não veem nem preenchem
  website: z.string().max(0).optional().default(""),
});
export type LeadValues = z.input<typeof leadSchema>;

/** Máscara (31) 99999-9999 */
export function maskWhatsapp(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export type SubmitResult = "enviado" | "indisponivel" | "erro";

export function buildPayload(values: z.output<typeof leadSchema>, origem: string) {
  const { website: _website, consentimento, ...resto } = values;
  return {
    ...(FORM_ACCESS_KEY ? { access_key: FORM_ACCESS_KEY } : {}),
    subject: `Contato pelo site: ${values.motivo} (${values.nome})`,
    from_name: "Site CONTÍNUA",
    ...resto,
    consentimentoLgpd: consentimento,
    origem,
    utm: JSON.stringify(getUtm() ?? {}),
    enviadoEm: new Date().toISOString(),
  };
}

export async function submitLead(
  values: z.output<typeof leadSchema>,
  origem: string,
  webhook: string = WEBHOOK_LEADS,
  doFetch: typeof fetch = fetch,
): Promise<SubmitResult> {
  if (values.website) return "enviado"; // robô: finge sucesso, não envia
  const semChave = webhook.includes("web3forms") && !FORM_ACCESS_KEY;
  if (!webhook || semChave) return "indisponivel"; // nunca declarar sucesso sem destino configurado
  try {
    const res = await doFetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildPayload(values, origem)),
    });
    if (!res.ok) {
      console.error("Formulário: o destino respondeu com erro", res.status);
      return "erro";
    }
    // O serviço responde 200 com success false quando recusa o envio.
    const corpo = (await res.json?.().catch(() => null)) as { success?: unknown; message?: string } | null;
    if (corpo && (corpo.success === false || corpo.success === "false")) {
      console.error("Formulário: envio recusado:", corpo.message);
      return "erro";
    }
    return "enviado";
  } catch (err) {
    console.error("Formulário: falha de rede ao enviar", err);
    return "erro";
  }
}
