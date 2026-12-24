import { Check, X } from "lucide-react";
import { BATCH, pick, type Lang } from "@/content/profile";

/** O caso de homologação do FIDC: a remessa entra, e só o título com problema fica de fora. */
export function BatchTable({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  return (
    <div className="rounded-2xl bg-surface p-5 text-ink shadow-[0_32px_64px_-32px_rgb(16_14_34/0.5)] md:p-6">
      <p className="font-display text-xl font-semibold">{pt ? "1 título comprado, 2 devolvidos" : "1 title bought, 2 returned"}</p>
      <ul className="mt-4 space-y-3">
        {BATCH.map(({ id, type, refused }) => (
          <li key={id} className="flex items-start gap-3">
            <span aria-hidden className={refused ? "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent" : "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-action text-on-action"}>
              {refused ? <X size={14} /> : <Check size={14} />}
            </span>
            <span>
              <span className="font-semibold">{pick(type, lang)}</span> <span className="text-sm text-muted">{id}</span>
              <span className="block text-muted">{refused ? pick(refused, lang) : pt ? "Aceita e comprada" : "Accepted and bought"}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
