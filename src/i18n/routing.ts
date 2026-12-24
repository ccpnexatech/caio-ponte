import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt-BR", "en"],
  defaultLocale: "pt-BR",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/sobre": { "pt-BR": "/sobre", en: "/about" },
    "/projetos/[slug]": { "pt-BR": "/projetos/[slug]", en: "/work/[slug]" },
  },
});

export type Locale = (typeof routing.locales)[number];
