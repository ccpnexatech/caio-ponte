import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BatchTable } from "@/components/case/batch-table";
import { CodeBlock } from "@/components/case/code-block";
import { PhoneLab } from "@/components/case/phone-lab";
import { CaseVideo } from "@/components/story/video";
import { Shot } from "@/components/ui/shot";
import { BACKSTAGE, langOf, pick, type Backstage, type Lang } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

const T = {
  pt: { back: "Todos os projetos", demo: "Abrir a demo", site: "Abrir o site", code: "Ver no GitHub", problem: "O problema", rules: "As regras", decision: "A decisão técnica", implemented: "A regra no código", marked: "A linha marcada aplica a regra.", outcome: "O resultado", video: "O projeto em vídeo", next: "Próximo projeto", batch: "Caso de homologação do repositório, com dados de teste." },
  en: { back: "All projects", demo: "Open the demo", site: "Open the website", code: "View on GitHub", problem: "The problem", rules: "The rules", decision: "The technical decision", implemented: "The rule in the code", marked: "The marked line applies the rule.", outcome: "The outcome", video: "The project on video", next: "Next project", batch: "Acceptance case from the repository, with test data." },
};

export const dynamicParams = false;
export const generateStaticParams = () => BACKSTAGE.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = BACKSTAGE.find((b) => b.slug === slug);
  if (!item) return {};
  const lang = langOf(locale);
  return pageMetadata({ pathname: "/projetos/[slug]", params: { slug } }, locale, { title: `${item.name}: ${pick(item.rule, lang).replace(/\.$/, "")}`, description: pick(item.ask, lang) });
}

/** As telas do projeto. Sem tela pública, mostra o que existe de verdade ou avisa que é ilustração. */
function Screens({ item, lang }: { item: Backstage; lang: Lang }) {
  if (item.slug === "apps") return <PhoneLab lang={lang} />;
  if (item.slug === "fidc") {
    return (
      <figure className="panel p-6 md:p-10">
        <div className="mx-auto max-w-xl"><BatchTable lang={lang} /></div>
        <figcaption className="mt-5 text-center text-sm text-muted">{T[lang].batch}</figcaption>
      </figure>
    );
  }
  const phones = item.shots.filter((s) => s.height > s.width);
  const windows = item.shots.filter((s) => s.height <= s.width);
  return (
    <div className="panel p-6 md:p-10">
      {windows.length > 0 ? (
        <div className="grid items-center gap-6 md:grid-cols-[2.618fr_1fr] md:gap-8">
          <Shot shot={windows[0]} lang={lang} sizes="(min-width: 768px) 680px, 90vw" />
          <Shot shot={phones[0]} lang={lang} sizes="260px" className="mx-auto w-52 md:w-full" />
          <div className="grid gap-6 sm:grid-cols-2 md:col-span-2">
            {windows.slice(1).map((shot) => <Shot key={shot.src} shot={shot} lang={lang} sizes="(min-width: 640px) 480px, 90vw" />)}
          </div>
        </div>
      ) : (
        <ul className="-mx-6 flex snap-x gap-6 overflow-x-auto px-6 pb-12 -mb-10 md:mx-0 md:justify-center md:gap-10 md:px-0" tabIndex={0} aria-label={lang === "pt" ? "Telas do projeto" : "Project screens"}>
          {phones.map((shot) => <li key={shot.src} className="w-56 shrink-0 snap-center md:w-64"><Shot shot={shot} lang={lang} sizes="260px" /></li>)}
        </ul>
      )}
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 lg:grid-cols-[1fr_1.618fr] lg:gap-12">
      <h2 className="text-2xl">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const index = BACKSTAGE.findIndex((b) => b.slug === slug);
  if (index < 0) notFound();
  const item = BACKSTAGE[index];
  const following = BACKSTAGE[(index + 1) % BACKSTAGE.length];
  const lang = langOf(locale);
  const t = T[lang];
  return (
    <article className="wrap pb-20 pt-6 md:pt-10">
      <Link href={{ pathname: "/", hash: "projetos" }} className="link inline-flex min-h-11 items-center">{t.back}</Link>
      <header className="mt-4 max-w-4xl">
        <h1><span className="block font-sans text-xl font-medium tracking-normal text-muted">{item.name}<span className="sr-only">: </span></span><span className="mt-3 block text-4xl md:text-5xl">{pick(item.rule, lang)}</span></h1>
        <p className="mt-5 text-muted">{pick(item.kind, lang)}<span className="block">{item.stack.join(", ")}</span></p>
        {(item.demo || item.url) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {item.demo && <a href={item.demo} rel="noopener noreferrer" className="btn-primary">{item.relation ? t.site : t.demo}</a>}
            {item.url && <a href={item.url} rel="noopener noreferrer" className={item.demo ? "btn-quiet" : "btn-primary"}>{t.code}</a>}
          </div>
        )}
      </header>
      <div className="mt-10"><Screens item={item} lang={lang} /></div>
      <div className="mt-16 space-y-14">
        <Row title={t.problem}><p className="max-w-text text-xl">{pick(item.ask, lang)}</p></Row>
        <Row title={t.rules}>
          <ul className="max-w-text space-y-4">
            {item.rules.map((rule) => <li key={rule.pt} className="flex gap-4"><span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />{pick(rule, lang)}</li>)}
          </ul>
        </Row>
        <Row title={t.decision}><p className="max-w-text">{pick(item.decision, lang)}</p></Row>
        <section>
          <h2 className="text-2xl">{t.implemented}</h2>
          <figure className="mt-4"><CodeBlock code={item.code} lang={lang} /><figcaption className="mt-3 text-sm text-muted">{pick(item.code.note, lang)} {t.marked}</figcaption></figure>
        </section>
        <Row title={t.outcome}><p className="max-w-text text-xl">{pick(item.outcome, lang)}</p></Row>
        <section>
          <h2 className="mb-4 text-2xl">{t.video}</h2>
          <CaseVideo slug={item.slug} name={item.name} lang={lang} />
        </section>
      </div>
      <Link href={{ pathname: "/projetos/[slug]", params: { slug: following.slug } }} className="panel mt-20 block p-7 hover:bg-line md:p-10">
        <span className="text-muted">{t.next}: {following.name}</span>
        <span className="mt-2 block font-display text-2xl font-semibold tracking-tight md:text-3xl">{pick(following.rule, lang)}</span>
      </Link>
    </article>
  );
}
