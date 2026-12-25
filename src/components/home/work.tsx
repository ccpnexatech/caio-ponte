import { ArrowUpRight, Lock } from "lucide-react";
import { AppPreview } from "@/components/case/app-preview";
import { BatchTable } from "@/components/case/batch-table";
import { Shot } from "@/components/ui/shot";
import { ALL_PROJECTS, BACKSTAGE, pick, type Backstage, type Lang } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const find = (slug: string) => BACKSTAGE.find((b) => b.slug === slug)!;
const OTHERS = ["TransparênciaBR", "Guia de Ativação", "LeadFlow", "Este portfólio"];

function Card({ item, lang, children, className, note, strong = false, wide = false }: { item: Backstage; lang: Lang; children: React.ReactNode; className?: string; note?: string; strong?: boolean; wide?: boolean }) {
  const Title = item.relation ? "h3" : "h4";
  return (
    <li className={cn("panel rise group relative flex flex-col overflow-hidden", strong && "on-hero bg-hero text-on-hero", className)}>
      <div className={cn("p-6 md:p-8", wide && "lg:max-w-[24rem] lg:pr-0")}>
        {item.relation && <p className="mb-4 w-fit rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-ink">{pick(item.relation, lang)}</p>}
        <Title className="font-display font-semibold tracking-tight">
          <Link href={{ pathname: "/projetos/[slug]", params: { slug: item.slug } }} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:rounded-panel focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-4 focus-visible:after:outline-current">
            <span className={cn("block font-sans text-base font-medium tracking-normal", strong ? "text-on-hero" : "text-muted")}>{item.name}{note && `, ${note}`}<span className="sr-only">: </span></span>
            <span className="mt-2 block text-2xl md:text-3xl">{pick(item.rule, lang)}</span>
          </Link>
        </Title>
        <p className={cn("mt-3", strong ? "text-on-hero" : "text-muted")}>{item.stack.slice(0, 4).join(", ")}</p>
      </div>
      {children}
    </li>
  );
}

/** Cada cartão abre com a regra de negócio e mostra a tela que nasceu dela. */
export function Work({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  const [academia, ofix, acessa, apps, fidc] = ["academia-cearense-de-cinema", "ofix", "acessa-evento", "apps", "fidc"].map(find);
  return (
    <section id="projetos" aria-labelledby="projetos-t" className="wrap pb-20 lg:pb-28">
      <h2 id="projetos-t" className="text-3xl md:text-4xl">{pt ? "Cada projeto começou por uma regra" : "Every project started with a rule"}</h2>
      <p className="mt-3 max-w-text text-muted">{pt ? "Os dois primeiros estão em produção, com gente usando. Escolha um para ver a regra, a tela e a decisão." : "The first two are in production, with real people using them. Pick one to see the rule, the screen and the decision."}</p>
      <ul className="mt-8 grid gap-4 lg:grid-cols-[repeat(21,minmax(0,1fr))]">
        <Card item={academia} lang={lang} className="lg:col-[span_13]">
          <div aria-hidden className="screen -mb-24 mt-auto flex justify-center px-6 md:px-8 lg:-mb-12"><Shot shot={academia.shots[0]} lang={lang} decorative sizes="(min-width: 1024px) 660px, 90vw" className="w-full" /></div>
        </Card>
        <Card item={apps} lang={lang} note={pt ? "tela ilustrativa" : "illustrative screen"} className="lg:col-[span_8]">
          <div aria-hidden className="screen -mb-52 mt-auto flex justify-center px-6"><AppPreview brand="#6B61C2" step={0} lang={lang} /></div>
        </Card>
      </ul>
      <h3 className="mt-14 text-2xl">{pt ? "Projetos que criei" : "Projects I created"}</h3>
      <ul className="mt-6 grid gap-4 lg:grid-cols-[repeat(21,minmax(0,1fr))]">
        <Card item={ofix} lang={lang} strong wide className="lg:col-[span_13] lg:min-h-[32rem]">
          <div aria-hidden className="screen -mb-36 mt-auto flex justify-center px-6 lg:absolute lg:bottom-0 lg:left-8 lg:right-0 lg:top-60 lg:mb-0 lg:block lg:px-0">
            <Shot shot={ofix.shots[1]} lang={lang} decorative sizes="740px" className="hidden w-[46rem] max-w-none lg:block" />
            <Shot shot={ofix.shots[0]} lang={lang} decorative sizes="260px" className="w-60 lg:absolute lg:-top-44 lg:right-10 lg:w-56" />
          </div>
        </Card>
        <Card item={acessa} lang={lang} className="lg:col-[span_8]">
          <div aria-hidden className="screen -mb-64 mt-auto flex justify-center px-6"><Shot shot={acessa.shots[0]} lang={lang} decorative sizes="260px" className="w-60" /></div>
        </Card>
        <Card item={fidc} lang={lang} className="lg:col-[span_21] lg:grid lg:grid-cols-[1fr_1.618fr] lg:items-center">
          <div className="mt-auto px-6 pb-6 md:px-8 md:pb-8 lg:mt-0 lg:pt-8"><BatchTable lang={lang} /></div>
        </Card>
      </ul>
      <h3 className="mt-14 text-2xl">{pt ? "Outros projetos" : "Other projects"}</h3>
      <ul className="mt-4 divide-y divide-line">
        {ALL_PROJECTS.filter(({ name }) => OTHERS.includes(name)).map((project) => (
          <li key={project.name} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[1fr_1.618fr_7rem] md:items-baseline">
            <span className="font-semibold">{project.url
              ? <a href={project.url} rel="noopener noreferrer" className="link inline-flex items-center gap-1">{project.name}<ArrowUpRight size={16} aria-hidden /></a>
              : <span className="inline-flex items-center gap-2">{project.name}<Lock size={14} aria-hidden className="text-muted" /></span>}</span>
            <span className="text-muted">{pick(project.desc, lang)}</span>
            <span className="text-sm text-muted">{pick(project.status, lang)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
