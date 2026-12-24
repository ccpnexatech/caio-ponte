import { RESULTS, pick, type Lang } from "@/content/profile";
import { cn } from "@/lib/cn";

/** Números com a origem de cada um. O primeiro é o maior de propósito. */
export function Results({ lang }: { lang: Lang }) {
  return (
    <section aria-labelledby="resultados-t" className="wrap py-16 lg:py-24">
      <h2 id="resultados-t" className="text-3xl md:text-4xl">{lang === "pt" ? "O que já entreguei, em números" : "What I've delivered, in numbers"}</h2>
      <ul className="mt-8 grid gap-4 lg:grid-cols-[1.618fr_1fr] lg:grid-rows-2">
        {RESULTS.map(({ value, text, source, url }, index) => (
          <li key={value} className={cn("rise rounded-panel p-7 md:p-9", index === 0 ? "on-hero flex flex-col justify-end bg-hero text-on-hero lg:row-span-2" : "bg-soft")}>
            <p className={cn("font-display font-semibold tracking-tighter", index === 0 ? "text-[7rem] md:text-[11rem]" : "text-5xl text-action md:text-6xl", "!leading-none")}>{value}</p>
            <p className={cn("mt-4 font-semibold", index === 0 ? "max-w-md text-2xl leading-snug" : "text-xl leading-snug")}>{pick(text, lang)}</p>
            <p className={cn("mt-2", index === 0 ? "text-on-hero" : "text-muted")}>{url ? <a href={url} rel="noopener noreferrer" className="link text-ink hover:text-action">{pick(source, lang)}</a> : pick(source, lang)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
