/** As trilhas do guia, na ordem em que aparecem. As lições ficam em content/guia/<slug>. */
export const TRAILS = [
  { slug: "pensar", name: "Pensar o projeto", desc: "Macro e micro, regra de negócio, decisão registrada e o que não fazer." },
  { slug: "react", name: "React", desc: "Componentes, estado, formulários, tipos e desempenho." },
  { slug: "next", name: "Next.js", desc: "Servidor, cache, sessão, imagens, SEO e idiomas." },
  { slug: "mobile", name: "React Native e Expo", desc: "Apps nativos, white-label, offline e acessibilidade no celular." },
  { slug: "publicacao", name: "Publicação de apps", desc: "EAS, App Store, Google Play, atualização OTA e chaves." },
  { slug: "testes", name: "Testes", desc: "Jest, Testing Library, Detox, Maestro, Playwright e contrato." },
  { slug: "backend", name: "API e banco de dados", desc: "NestJS, Prisma, SQL, multi-tenant e concorrência." },
  { slug: "design", name: "Design e Figma", desc: "Do layout ao código, tokens, hierarquia e texto de interface." },
  { slug: "claude", name: "IA no dia a dia", desc: "Claude, skills, MCP e como eu confiro o que a IA escreve." },
  { slug: "qualidade", name: "Qualidade e publicação", desc: "Git, revisão, CI, monitoramento, Lighthouse e SEO." },
] as const;

export type TrailSlug = (typeof TRAILS)[number]["slug"];

/** Quanto eu uso o assunto da lição. Aparece no topo dela, para ninguém confundir estudo com experiência. */
export const USAGE = {
  "dia-a-dia": "Uso no dia a dia",
  projeto: "Uso em projeto próprio",
  explorando: "Estou explorando",
  conceito: "Conceito que me guia",
} as const;

export type Usage = keyof typeof USAGE;

/** Data da última atualização do conjunto. Mude quando alterar o conteúdo. */
export const GUIDE_UPDATED = "2026-12-24";
