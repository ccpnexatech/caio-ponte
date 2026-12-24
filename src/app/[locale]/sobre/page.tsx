import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Metrics } from "@/components/story/metrics";
import { PathVideo } from "@/components/story/video";
import { CHAPTERS, COMPANY_WORK, DAILY, EDUCATION, GOALS, PROFILE, TOOLBOX, VIDEO_SCRIPT, langOf, pick } from "@/content/profile";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

const T = {
  pt: {
    meta: { title: "Sobre", description: "Trajetória, rotina de trabalho, formação e atividade de Caio César Ponte, desenvolvedor full-stack em Fortaleza, especialista em front-end e mobile." },
    title: "Quatro anos entre a área de negócio e o código", path: "Experiência", company: "O que faço na empresa", companySub: "O código é privado. A porcentagem é a parte aproximada da minha atividade no GitLab desde julho de 2025.",
    routine: "Minha rotina", tools: "Ferramentas", education: "Formação", goals: "O que busco", video: "A trajetória em 36 segundos", script: "Ler o roteiro do vídeo", portrait: "Retrato de Caio César Ponte",
  },
  en: {
    meta: { title: "About", description: "Path, working routine, education and activity of Caio César Ponte, full-stack developer in Fortaleza, Brazil, specialized in front-end and mobile." },
    title: "Four years between the business team and the code", path: "Experience", company: "What I do at the company", companySub: "The code is private. The percentage is the approximate share of my GitLab activity since July 2025.",
    routine: "My routine", tools: "Tools", education: "Education", goals: "What I'm looking for", video: "The path in 36 seconds", script: "Read the video script", portrait: "Portrait of Caio César Ponte",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata("/sobre", locale, T[langOf(locale)].meta);
}

function Block({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_1.618fr] lg:gap-12">
      <div><h2 className="text-2xl md:text-3xl">{title}</h2>{sub && <p className="mt-3 text-muted">{sub}</p>}</div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = langOf(locale);
  const t = T[lang];
  return (
    <div className="wrap space-y-20 pb-20 pt-8 md:pt-14">
      <header className="grid items-center gap-8 md:grid-cols-[1.618fr_1fr] md:gap-14">
        <div>
          <h1 className="text-4xl md:text-5xl">{t.title}</h1>
          <p className="mt-6 max-w-text text-xl text-muted">{pick(PROFILE.availability, lang)}</p>
        </div>
        <Image src={PROFILE.photo} alt={t.portrait} width={1254} height={1254} priority quality={90} sizes="(min-width: 768px) 400px, 90vw" className="aspect-square w-full rounded-panel object-cover" />
      </header>

      <Block title={t.path}>
        <ol className="space-y-10">
          {[...CHAPTERS].reverse().map((chapter) => (
            <li key={chapter.n}>
              <p className="text-muted">{pick(chapter.years, lang)}</p>
              <h3 className="mt-1 text-xl">{pick(chapter.title, lang)}</h3>
              <p className="font-medium">{pick(chapter.lede, lang)}</p>
              <div className="mt-3 max-w-text space-y-3 text-muted">{chapter.body.map((text) => <p key={text.pt}>{pick(text, lang)}</p>)}</div>
            </li>
          ))}
        </ol>
      </Block>

      <section>
        <h2 className="mb-5 text-2xl md:text-3xl">{t.video}</h2>
        <PathVideo lang={lang} />
        <details className="mt-4"><summary className="link inline-block min-h-11 cursor-pointer py-2">{t.script}</summary>
          <ol className="mt-2 max-w-text list-decimal space-y-2 pl-6 text-muted">{VIDEO_SCRIPT[lang].map((line) => <li key={line}>{line}</li>)}</ol>
        </details>
      </section>

      <Block title={t.company} sub={t.companySub}>
        <ul className="divide-y divide-line">
          {COMPANY_WORK.map((work) => (
            <li key={work.name.pt} className="grid grid-cols-[1fr_auto] gap-x-6 py-4 first:pt-0">
              <h3 className="font-sans text-base tracking-normal">{pick(work.name, lang)}</h3><span className="font-semibold tabular-nums">{work.share > 0 ? `${work.share}%` : "<1%"}</span>
              <p className="col-span-2 max-w-text text-muted">{pick(work.desc, lang)}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Metrics lang={lang} />

      <Block title={t.routine}>
        <ol className="space-y-6">
          {DAILY.map((step) => <li key={step.when.pt}><h3 className="font-sans text-base tracking-normal">{pick(step.when, lang)}</h3><p className="max-w-text text-muted">{pick(step.what, lang)}</p></li>)}
        </ol>
      </Block>

      <Block title={t.tools}>
        <dl className="grid gap-6 sm:grid-cols-2">
          {TOOLBOX.map(({ group, items }) => <div key={group.pt}><dt className="font-semibold">{pick(group, lang)}</dt><dd className="text-muted">{items.join(", ")}</dd></div>)}
        </dl>
      </Block>

      <Block title={t.goals}>
        <ul className="space-y-6">{GOALS.map(({ title, text }) => <li key={title.pt}><h3 className="font-sans text-base tracking-normal">{pick(title, lang)}</h3><p className="max-w-text text-muted">{pick(text, lang)}</p></li>)}</ul>
      </Block>

      <Block title={t.education}>
        <dl className="space-y-4">{EDUCATION.map(({ title, where }) => <div key={title.pt}><dt className="font-semibold">{pick(title, lang)}</dt><dd className="text-muted">{pick(where, lang)}</dd></div>)}</dl>
      </Block>
    </div>
  );
}
