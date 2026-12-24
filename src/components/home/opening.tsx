import Image from "next/image";
import { LinkedInButton } from "@/components/ui/linkedin-button";
import { PROFILE, pick, type Lang } from "@/content/profile";

const T = {
  pt: {
    title: "Transformo regra de negócio em apps que funcionam em produção.",
    sub: "Minha especialidade é front-end e mobile, com React, React Native e TypeScript. Também faço a API e o banco de dados, com NestJS e PostgreSQL.",
    work: "Ver projetos",
    facts: ["Disponível para novas vagas", "Fortaleza, UTC−3", "Remoto para times internacionais", "Inglês avançado"],
  },
  en: {
    title: "I turn business rules into apps that work in production.",
    sub: "Front-end and mobile are my specialty, with React, React Native and TypeScript. I also build the API and the database, with NestJS and PostgreSQL.",
    work: "See projects",
    facts: ["Open to new roles", "Fortaleza, UTC−3", "Remote for international teams", "Advanced English"],
  },
};

export function Opening({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section aria-labelledby="titulo" className="wrap grid items-center gap-10 pb-16 pt-8 md:pt-14 lg:grid-cols-[1.618fr_1fr] lg:gap-16 lg:pb-24">
      <div>
        <div className="flex items-center gap-4">
          <Image src={PROFILE.photo} alt="" width={112} height={112} priority className="size-14 rounded-full object-cover lg:hidden" />
          <p className="leading-snug">
            <span className="font-semibold">{PROFILE.name}</span>
            <span className="block text-muted">{pick(PROFILE.role, lang)}</span>
          </p>
        </div>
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
      <Image src={PROFILE.photo} alt={lang === "pt" ? "Retrato de Caio César Ponte" : "Portrait of Caio César Ponte"} width={1254} height={1254} priority sizes="(min-width: 1024px) 380px, 1px" className="hidden aspect-[4/5] w-full rounded-panel object-cover lg:block" />
    </section>
  );
}
