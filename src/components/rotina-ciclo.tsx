import {
  BarChart3,
  ClipboardCheck,
  MessageSquare,
  MessagesSquare,
  Repeat,
  Wrench,
} from "lucide-react";

const icones = [ClipboardCheck, MessageSquare, Wrench, BarChart3, MessagesSquare] as const;

/** Rotina mensal como linha do tempo / ciclo: o 5º passo volta para o 1º. */
export function RotinaCiclo({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <div className="cf-cycle">
      <p className="cf-cycle-tag">
        <Repeat size={18} aria-hidden="true" />
        Todo mês
      </p>
      <span className="cf-cycle-back" aria-hidden="true" />
      <ol className="cf-cycle-list">
        {items.map((s, i) => {
          const Icone = icones[i % icones.length]!;
          return (
            <li key={s.title} style={{ ["--i" as string]: i }}>
              <span className="cf-cycle-num">{i + 1}</span>
              <div className="cf-cycle-body">
                <Icone size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
