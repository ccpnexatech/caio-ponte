import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GuideSearch } from "@/components/guide/search";
import { TRAILS } from "@/content/guide";
import { PROFILE } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { LESSONS } from "@/lib/guide";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

const TITLE = "Guia aberto: como eu programo, do projeto à publicação";
const DESCRIPTION = `${LESSONS.length} lições curtas sobre React, Next.js, React Native, Expo, testes, back-end, Figma e IA, com exemplos dos meus projetos.`;

export function generateMetadata(): Metadata {
  return pageMetadata("/guia", "pt-BR", { title: TITLE, description: DESCRIPTION });
}

export default async function GuidePage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "pt-BR") permanentRedirect("/pt-BR/guia");
  setRequestLocale(locale);
  const nameOf = Object.fromEntries(TRAILS.map(({ slug, name }) => [slug, name]));
  const comparisons = LESSONS.filter((lesson) => lesson.comparison);
  return (
    <div className="wrap pb-20 pt-8 md:pt-14">
      <h1 className="max-w-4xl text-4xl md:text-5xl">{TITLE}</h1>
      <p className="mt-6 max-w-text text-xl text-muted">{LESSONS.length} lições curtas, em {TRAILS.length} trilhas. Cada uma mostra o que uso, por que escolhi e um exemplo real.</p>
      <GuideSearch items={LESSONS.map(({ trail, slug, title, description }) => ({ trail, slug, title, description, trailName: nameOf[trail] }))}>
        <ul className="mt-2 grid gap-4 sm:grid-cols-2">
          {TRAILS.map((trail) => (
            <li key={trail.slug} className="panel rise relative flex flex-col p-6 hover:bg-line md:p-7">
              <h2 className="text-2xl"><Link href={{ pathname: "/guia/[trail]", params: { trail: trail.slug } }} className="after:absolute after:inset-0 after:rounded-panel">{trail.name}</Link></h2>
              <p className="mt-2 text-muted">{trail.desc}</p>
            </li>
          ))}
        </ul>
        <section aria-labelledby="comparacoes" className="mt-16">
          <h2 id="comparacoes" className="text-3xl">Comparações</h2>
          <p className="mt-3 max-w-text text-muted">Uma ferramenta ao lado da outra, com o contexto em que cada uma ganha.</p>
          <ul className="mt-6 grid gap-x-10 gap-y-1 md:grid-cols-2">
            {comparisons.map((lesson) => (
              <li key={lesson.slug}><Link href={{ pathname: "/guia/[trail]/[lesson]", params: { trail: lesson.trail, lesson: lesson.slug } }} className="link inline-flex min-h-11 items-center">{lesson.title}</Link></li>
            ))}
          </ul>
        </section>
      </GuideSearch>
      <section aria-labelledby="como" className="mt-16 max-w-text">
        <h2 id="como" className="text-2xl">Como este guia é feito</h2>
        <p className="mt-4">As decisões, os projetos e os erros são meus. A escrita teve ajuda do Claude, a partir dos meus repositórios. Cada lição diz se eu uso aquilo todo dia, em projeto próprio ou se ainda estou explorando.</p>
        <p className="mt-4">Achou um erro? <a href={PROFILE.linkedin} rel="noopener noreferrer" className="link">Me avise no LinkedIn</a>.</p>
      </section>
    </div>
  );
}
