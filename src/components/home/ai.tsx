import { AI_STEPS, AI_WORK, pick, type Lang } from "@/content/profile";
import { Link } from "@/i18n/navigation";

/** Como a IA entra no trabalho, e o que já construí com ela. */
export function Ai({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  return (
    <section aria-labelledby="ia-t" className="wrap py-16 lg:py-24">
      <h2 id="ia-t" className="max-w-3xl text-3xl md:text-4xl">{pt ? "Uso IA todos os dias, e a decisão continua minha" : "I use AI every day, and the decision stays mine"}</h2>
      <ol className="mt-8 grid overflow-hidden rounded-panel bg-accent-soft md:grid-cols-3">
        {AI_STEPS.map(({ title, text }, index) => (
          <li key={title.pt} className="rise border-line p-7 md:border-l md:p-9 md:first:border-l-0">
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-accent font-display text-lg font-semibold text-on-accent">{index + 1}</span>
            <h3 className="mt-5 text-2xl">{pick(title, lang)}</h3>
            <p className="mt-2">{pick(text, lang)}</p>
          </li>
        ))}
      </ol>
      <ul className="mt-8 divide-y divide-line">
        {AI_WORK.map(({ name, text, url }) => (
          <li key={name} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[1fr_2.618fr]">
            <span className="font-semibold">{url ? <a href={url} rel="noopener noreferrer" className="link">{name}</a> : name}</span>
            <span className="text-muted">{pick(text, lang)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6"><Link href={{ pathname: "/guia/[trail]", params: { trail: "claude" } }} locale="pt-BR" hrefLang="pt-BR" className="link">{pt ? "Ler as lições sobre IA no dia a dia" : "Read my lessons on working with AI (in Portuguese)"}</Link></p>
    </section>
  );
}
