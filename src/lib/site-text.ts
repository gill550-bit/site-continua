// Textos editáveis do site: valores padrão vêm de src/content.ts; edições feitas
// pelo agente (tabela site_text_overrides) substituem folhas de texto por caminho.
import { content } from "@/content";

type Node = unknown;
const original: Node = structuredClone(content);

/** Áreas que não são editáveis pelo agente (telas de login/conexão). */
const BLOCKED_PREFIXES = ["integrations."];
/** Palavras que o site nunca pode prometer. */
export const BANNED_TERMS = ["mais barato", "garantia", "garantimos", "garantido", "laudo"];
export const MAX_TEXT_LENGTH = 5000;

function collect(node: Node, prefix: string, out: Map<string, string>) {
  if (typeof node === "string") {
    out.set(prefix, node);
  } else if (Array.isArray(node)) {
    node.forEach((item, i) => collect(item, prefix ? `${prefix}.${i}` : String(i), out));
  } else if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) collect(value, prefix ? `${prefix}.${key}` : key, out);
  }
}

const defaults = new Map<string, string>();
collect(original, "", defaults);
for (const path of [...defaults.keys()]) {
  if (BLOCKED_PREFIXES.some((p) => path.startsWith(p))) defaults.delete(path);
}

/** Todos os textos editáveis com seu valor padrão. */
export function editableDefaults(): ReadonlyMap<string, string> {
  return defaults;
}

export function validateTextEdit(path: unknown, value: unknown): string | null {
  if (typeof path !== "string" || !defaults.has(path)) return "Texto não encontrado. Use list_site_texts para ver os caminhos válidos.";
  if (typeof value !== "string" || !value.trim()) return "O novo texto não pode ficar vazio.";
  if (value.length > MAX_TEXT_LENGTH) return `O texto passa de ${MAX_TEXT_LENGTH} caracteres.`;
  const lower = value.toLowerCase();
  const banned = BANNED_TERMS.find((t) => lower.includes(t));
  if (banned) return `O site não pode usar "${banned}" como promessa. Reescreva sem esse termo.`;
  return null;
}

function setPath(path: string, value: string) {
  const keys = path.split(".");
  let node: Record<string, unknown> = content as unknown as Record<string, unknown>;
  for (const key of keys.slice(0, -1)) {
    const next = node[key];
    if (!next || typeof next !== "object") return;
    node = next as Record<string, unknown>;
  }
  const last = keys[keys.length - 1] ?? "";
  if (typeof node[last] === "string") node[last] = value;
}

let applied = new Set<string>();
let lastKey = "";

/** Aplica as edições salvas sobre o conteúdo (idempotente). */
export function applySiteTexts(overrides: ReadonlyArray<{ path: string; value: string }>) {
  const valid = overrides.filter((o) => validateTextEdit(o.path, o.value) === null);
  const key = JSON.stringify(valid);
  if (key === lastKey) return;
  for (const path of applied) setPath(path, defaults.get(path)!);
  for (const o of valid) setPath(o.path, o.value);
  applied = new Set(valid.map((o) => o.path));
  lastKey = key;
}
