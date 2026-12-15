import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { content, FORM_ACCESS_KEY, WEBHOOK_LEADS } from "@/content";
import { Button } from "@/components/ui/button";
import { WhatsappButton } from "@/components/whatsapp";
import { leadSchema, maskWhatsapp, submitLead } from "@/lib/leads";
import { track } from "@/lib/tracking";

type Campo = "nome" | "whatsapp" | "voceE" | "motivo" | "email" | "consentimento";
type Status = "idle" | "enviando" | "enviado" | "indisponivel" | "erro";

const ordem: readonly Campo[] = ["nome", "whatsapp", "voceE", "motivo", "email", "consentimento"];

/** Formulário de pedido de check-up. Nunca declara sucesso sem destino configurado. */
export function ContactForm() {
  const t = content.contato;
  const f = t.form;
  const [v, setV] = useState({
    nome: "",
    whatsapp: "",
    voceE: "",
    motivo: "",
    email: "",
    mensagem: "",
    website: "",
  });
  const [aceito, setAceito] = useState(false);
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  // Sem JavaScript, o navegador valida os campos obrigatórios e envia por POST direto ao Web3Forms.
  // Com JavaScript, a validação e as mensagens de erro são as do próprio formulário.
  const [hidratado, setHidratado] = useState(false);
  useEffect(() => setHidratado(true), []);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV({ ...v, [k]: e.target.value });

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const parsed = leadSchema.safeParse({ ...v, consentimento: aceito });
    if (!parsed.success) {
      const novos: Partial<Record<Campo, string>> = {};
      for (const issue of parsed.error.issues) {
        const campo = issue.path[0] as Campo;
        if (!novos[campo]) novos[campo] = issue.message;
      }
      setErros(novos);
      const primeiro = ordem.find((c) => novos[c]);
      if (primeiro) formRef.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }
    setErros({});
    setStatus("enviando");
    const resultado = await submitLead(parsed.data, window.location.pathname);
    if (resultado === "enviado") track("envio_formulario");
    setStatus(resultado);
  }

  if (status === "enviado") {
    const s = t.sucesso;
    return (
      <div className="thanks" role="status">
        <h2>{s.title}</h2>
        <h3>{s.agoraTitle}</h3>
        <ol className="chamado-list">
          {s.passos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
        <div className="calc-actions">
          <WhatsappButton variant="outlineLight" />
        </div>
      </div>
    );
  }

  const fallback = `Olá! Tentei enviar uma mensagem pelo site da CONTÍNUA. Nome: ${v.nome}.`;
  const erro = (c: Campo) =>
    erros[c] ? { "aria-invalid": true as const, "aria-describedby": `erro-${c}` } : {};
  const msgErro = (c: Campo) =>
    erros[c] ? (
      <p id={`erro-${c}`} className="field-error">
        {erros[c]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      onSubmit={enviar}
      method="post"
      action={WEBHOOK_LEADS}
      noValidate={hidratado}
      className="form-grid"
      aria-label={t.h1}
    >
      <input type="hidden" name="access_key" value={FORM_ACCESS_KEY} />
      <input type="hidden" name="subject" value="Novo contato pelo site da CONTÍNUA" />
      <input type="hidden" name="from_name" value="Site CONTÍNUA" />
      <div className="field">
        <label htmlFor="f-nome">{f.nome} *</label>
        <input
          id="f-nome"
          name="nome"
          className="control"
          autoComplete="name"
          required
          aria-required="true"
          value={v.nome}
          onChange={set("nome")}
          {...erro("nome")}
        />
        {msgErro("nome")}
      </div>
      <div className="field">
        <label htmlFor="f-whatsapp">{f.whatsapp} *</label>
        <input
          id="f-whatsapp"
          name="whatsapp"
          className="control"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required
          aria-required="true"
          placeholder="(31) 99999-9999"
          value={v.whatsapp}
          onChange={(e) => setV({ ...v, whatsapp: maskWhatsapp(e.target.value) })}
          {...erro("whatsapp")}
        />
        {msgErro("whatsapp")}
      </div>
      <div className="field">
        <label htmlFor="f-voce">{f.voceE} *</label>
        <select
          id="f-voce"
          name="voceE"
          className="control"
          value={v.voceE}
          required
          aria-required="true"
          onChange={set("voceE")}
          {...erro("voceE")}
        >
          <option value="">Selecione…</option>
          {f.opcoes.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {msgErro("voceE")}
      </div>
      <div className="field">
        <label htmlFor="f-motivo">{f.motivo} *</label>
        <select
          id="f-motivo"
          name="motivo"
          className="control"
          value={v.motivo}
          required
          aria-required="true"
          onChange={set("motivo")}
          {...erro("motivo")}
        >
          <option value="">Selecione…</option>
          {f.motivos.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {msgErro("motivo")}
      </div>
      <div className="field full">
        <label htmlFor="f-email">{f.email}</label>
        <input
          id="f-email"
          name="email"
          className="control"
          type="email"
          autoComplete="email"
          value={v.email}
          onChange={set("email")}
          {...erro("email")}
        />
        {msgErro("email")}
      </div>
      <div className="field full">
        <label htmlFor="f-msg">{f.mensagem}</label>
        <textarea
          id="f-msg"
          name="mensagem"
          className="control"
          maxLength={1000}
          value={v.mensagem}
          onChange={set("mensagem")}
        />
      </div>
      {/* Honeypot: invisível para pessoas; robôs costumam preencher. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input
          id="f-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={v.website}
          onChange={set("website")}
        />
      </div>
      <div className="field full">
        <label className="check-field" htmlFor="f-consent">
          <input
            id="f-consent"
            name="consentimento"
            type="checkbox"
            required
            aria-required="true"
            checked={aceito}
            onChange={(e) => setAceito(e.target.checked)}
            {...erro("consentimento")}
          />
          <span>
            {f.consentimento.replace("Política de Privacidade.", "")}
            <Link to="/privacidade">Política de Privacidade</Link>.
          </span>
        </label>
        {msgErro("consentimento")}
      </div>
      <div className="field full" aria-live="polite">
        {status === "indisponivel" && <p className="form-status warn">{t.indisponivel}</p>}
        {status === "erro" && (
          <>
            <p className="form-status error">{t.falha}</p>
            <div className="calc-actions">
              <WhatsappButton variant="outlineLight" message={fallback} label={content.ui.whatsapp} />
            </div>
          </>
        )}
      </div>
      <div className="field full">
        <Button type="submit" variant="hero" size="cta" disabled={status === "enviando"}>
          {status === "enviando" ? f.enviando : f.enviar}
        </Button>
      </div>
    </form>
  );
}
