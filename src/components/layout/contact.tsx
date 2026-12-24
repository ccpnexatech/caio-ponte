import { LinkedInButton } from "@/components/ui/linkedin-button";
import { PROFILE, type Lang } from "@/content/profile";

const T = {
  pt: {
    title: "Tem uma vaga ou um projeto? Me chama no LinkedIn.",
    body: "É onde respondo mais rápido. Conte em uma linha qual é a vaga ou o projeto.",
    github: "Ver código no GitHub",
    facts: [["Trabalho", "Remoto para times internacionais, ou presencial em Fortaleza"], ["Idiomas", "Português nativo e inglês avançado"], ["Fuso", "UTC−3, com horário em comum com as Américas e a Europa"]],
  },
  en: {
    title: "Have a role or a project? Message me on LinkedIn.",
    body: "It's where I reply fastest. Tell me in one line about the role or the project.",
    github: "See code on GitHub",
    facts: [["Work", "Remote for international teams, or on-site in Fortaleza"], ["Languages", "Native Portuguese and advanced English"], ["Time zone", "UTC−3, overlapping with the Americas and Europe"]],
  },
};

export function Contact({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section id="contato" tabIndex={-1} aria-labelledby="contato-t" className="wrap pb-8 outline-none">
      <div className="panel on-hero grid gap-10 bg-hero p-7 text-on-hero md:p-12 lg:grid-cols-[1.618fr_1fr] lg:gap-16">
        <div>
          <h2 id="contato-t" className="text-3xl md:text-4xl">{t.title}</h2>
          <p className="mt-4 max-w-text">{t.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <LinkedInButton lang={lang} className="btn bg-accent text-on-accent hover:bg-accent/90" />
            <a href={PROFILE.github} rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{t.github}</a>
          </div>
        </div>
        <dl className="space-y-4 self-center">
          {t.facts.map(([term, detail]) => <div key={term}><dt className="font-semibold">{term}</dt><dd>{detail}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
