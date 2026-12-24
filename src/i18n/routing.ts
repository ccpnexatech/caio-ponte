import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt-BR", "en"],
  defaultLocale: "pt-BR",
  localePrefix: "always",
  // Os idiomas de cada página ficam nos metadados: o guia só existe em português.
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/sobre": { "pt-BR": "/sobre", en: "/about" },
    "/guia": "/guia",
    "/guia/[trail]": "/guia/[trail]",
    "/guia/[trail]/[lesson]": "/guia/[trail]/[lesson]",
    "/projetos/[slug]": { "pt-BR": "/projetos/[slug]", en: "/work/[slug]" },
  },
});

export type Locale = (typeof routing.locales)[number];
