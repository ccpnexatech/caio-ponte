import Image from "next/image";
import { LinkedInButton } from "@/components/ui/linkedin-button";
import { BACKSTAGE, PROFILE, pick, type Lang } from "@/content/profile";

const T = {
  pt: {
    title: "Transformo regra de negócio em apps que funcionam em produção.",
    sub: "Minha especialidade é front-end e mobile, com React, React Native e TypeScript. Também faço a API e o banco de dados, com NestJS e PostgreSQL.",
    work: "Ver projetos",
    facts: ["Disponível para novas vagas", "Fortaleza, UTC−3", "Remoto para times internacionais", "Inglês avançado"],
    portrait: "Retrato de Caio César Ponte", rule: "O cliente aprova sem criar conta", live: "No ar",
  },
  en: {
    title: "I turn business rules into apps that work in production.",
    sub: "Front-end and mobile are my specialty, with React, React Native and TypeScript. I also build the API and the database, with NestJS and PostgreSQL.",
    work: "See projects",
    facts: ["Open to new roles", "Fortaleza, UTC−3", "Remote for international teams", "Advanced English"],
    portrait: "Portrait of Caio César Ponte", rule: "Customers approve without an account", live: "Live",
  },
};

/** O retrato com o meu trabalho em volta: a regra chega, vira tela e vai para o ar. */
function Portrait({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [screen] = BACKSTAGE.find(({ slug }) => slug === "ofix")!.shots;
  return (
    <div className="relative mx-auto w-full max-w-sm pb-8 lg:max-w-none">
      <Image src={PROFILE.portrait} alt={t.portrait} width={1003} height={1254} priority quality={90} sizes="(min-width: 1024px) 400px, (min-width: 424px) 384px, 90vw" className="h-auto w-full rounded-panel" />
      <div aria-hidden>
        <p className="step step-1 absolute -left-3 bottom-24 max-w-[11rem] rounded-2xl bg-accent px-4 py-3 font-semibold leading-snug text-on-accent md:-left-8">{t.rule}</p>
        <div className="step step-2 absolute bottom-0 right-3 w-28 overflow-hidden rounded-2xl border-4 border-page bg-surface md:w-32 lg:-right-6">
          <Image src={screen.src} alt="" width={screen.width} height={screen.height} sizes="128px" className="h-auto w-full" />
        </div>
        <p className="step step-3 absolute bottom-3 left-4 flex items-center gap-2 rounded-full bg-action px-4 py-2 font-semibold text-on-action"><span className="pulse size-2.5 rounded-full bg-current" />{t.live}</p>
      </div>
    </div>
  );
}

export function Opening({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section aria-labelledby="titulo" className="wrap grid items-center gap-12 pb-16 pt-8 md:pt-14 lg:grid-cols-[1.618fr_1fr] lg:gap-20 lg:pb-24">
      <div>
        <p className="leading-snug">
          <span className="font-semibold">{PROFILE.name}</span>
          <span className="block text-muted">{pick(PROFILE.role, lang)}</span>
        </p>
        <h1 id="titulo" className="mt-6 text-4xl md:text-5xl lg:text-6xl">{t.title}</h1>
        <p className="mt-6 max-w-text text-xl text-muted">{t.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkedInButton lang={lang} />
          <a href="#projetos" className="btn-quiet">{t.work}</a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-muted">
          {t.facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
      </div>
      <Portrait lang={lang} />
    </section>
  );
}
