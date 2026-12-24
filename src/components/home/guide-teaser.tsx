import { TRAILS } from "@/content/guide";
import type { Lang } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import { LESSONS } from "@/lib/guide";

/** Convite para o guia. O conteúdo existe só em português. */
export function GuideTeaser({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  return (
    <section aria-labelledby="guia-t" className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_1.618fr] lg:gap-16 lg:py-24">
      <div>
        <h2 id="guia-t" className="text-3xl md:text-4xl">{pt ? "Um guia aberto de como eu trabalho" : "An open guide to how I work"}</h2>
        <p className="mt-4 text-muted">{pt ? `${LESSONS.length} lições curtas, do primeiro rabisco à publicação na loja, com o motivo de cada escolha.` : `${LESSONS.length} short lessons in Portuguese, from the first sketch to the store release, with the reason behind each choice.`}</p>
        <Link href="/guia" locale="pt-BR" hrefLang="pt-BR" className="btn-quiet mt-6">{pt ? "Abrir o guia" : "Open the guide (in Portuguese)"}</Link>
      </div>
      <ul lang="pt-BR" className="grid content-start gap-x-10 sm:grid-cols-2">
        {TRAILS.map(({ slug, name }) => (
          <li key={slug} className="border-b border-line"><Link href={{ pathname: "/guia/[trail]", params: { trail: slug } }} locale="pt-BR" className="flex min-h-14 items-center text-lg font-semibold hover:text-action">{name}</Link></li>
        ))}
      </ul>
    </section>
  );
}
