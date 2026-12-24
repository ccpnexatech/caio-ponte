import { CHAPTERS, EDUCATION, pick, type Lang } from "@/content/profile";
import { Link } from "@/i18n/navigation";

/** A trajetória em duas linhas. A versão completa fica em /sobre. */
export function Path({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  const [trainee, developer] = CHAPTERS;
  return (
    <section aria-labelledby="trajetoria-t" className="wrap grid gap-10 py-16 lg:grid-cols-[1.618fr_1fr] lg:gap-16 lg:py-24">
      <div>
        <h2 id="trajetoria-t" className="text-3xl md:text-4xl">{pt ? "Comecei nos processos, hoje publico os apps" : "I started with processes, now I ship the apps"}</h2>
        <ol className="mt-8 space-y-6">
          {[developer, trainee].map(({ n, years, lede, title }) => (
            <li key={n} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
              <span className="text-muted">{pick(years, lang)}</span>
              <span><span className="font-semibold">{pick(lede, lang)}</span><span className="block text-muted">{pick(title, lang)}</span></span>
            </li>
          ))}
        </ol>
        <p className="mt-8"><Link href="/sobre" className="link">{pt ? "Ver a trajetória completa" : "See the full path"}</Link></p>
      </div>
      <div className="panel rise self-start p-8">
        <h3 className="text-2xl">{pt ? "Formação" : "Education"}</h3>
        <dl className="mt-4 space-y-4">
          {EDUCATION.slice(0, 3).map(({ title, where }) => <div key={title.pt}><dt className="font-semibold">{pick(title, lang)}</dt><dd className="text-muted">{pick(where, lang)}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
