import { TRAILS } from "@/content/guide";
import { BACKSTAGE } from "@/content/profile";
import { lessonsOf } from "@/lib/guide";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Índice curto do site para agentes de IA (llmstxt.org). */
export function GET() {
  const at = (path: string) => `${SITE_URL}/pt-BR${path}`;
  const lines = [
    "# Caio César Ponte",
    "",
    "> Desenvolvedor full-stack em Fortaleza, Brasil, especialista em front-end e mobile (React, React Native, TypeScript, NestJS, PostgreSQL). Portfólio com estudos de caso e um guia aberto, em português.",
    "",
    "## Páginas principais",
    "",
    `- [Início](${at("")}): projetos, resultados e contato`,
    `- [Sobre](${at("/sobre")}): experiência, rotina, ferramentas e formação`,
    `- [English version](${SITE_URL}/en): portfolio in English`,
    "",
    "## Projetos",
    "",
    ...BACKSTAGE.map((item) => `- [${item.name}](${at(`/projetos/${item.slug}`)}): ${item.rule.pt}`),
    ...TRAILS.flatMap((trail) => [
      "",
      `## Guia: ${trail.name}`,
      "",
      ...lessonsOf(trail.slug).map((lesson) => `- [${lesson.title}](${at(`/guia/${trail.slug}/${lesson.slug}`)}): ${lesson.description}`),
    ]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
