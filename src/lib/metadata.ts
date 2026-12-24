import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const TITLE = "Caio César Ponte, desenvolvedor full-stack, front-end e mobile";
const DESC =
  "Portfólio de Caio César Ponte, desenvolvedor full-stack especialista em front-end e mobile: React, React Native, TypeScript, NestJS e PostgreSQL. Fortaleza, CE.";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Caio Ponte" },
  description: DESC,
  keywords: ["Caio César Ponte", "Desenvolvedor full-stack", "Desenvolvedor front-end", "React Native", "React", "TypeScript", "Next.js", "Mobile", "Fortaleza", "Portfólio", "Remotion"],
  authors: [{ name: "Caio César Ponte", url: SITE_URL }],
  creator: "Caio César Ponte",
  category: "technology",
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    alternateLocale: "en_US",
    url: SITE_URL,
    siteName: "Caio César Ponte",
    title: TITLE,
    description: DESC,
    images: [{ url: "/api/og", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/api/og"] },
  robots: { index: true, follow: true },
};

export type Page = "/" | "/sobre" | { pathname: "/projetos/[slug]"; params: { slug: string } } | GuidePage;
export type GuidePage = "/guia" | { pathname: "/guia/[trail]"; params: { trail: string } } | { pathname: "/guia/[trail]/[lesson]"; params: { trail: string; lesson: string } };

/** O guia existe só em português. As outras páginas, nos dois idiomas. */
export const localesOf = (href: Page): readonly Locale[] => (JSON.stringify(href).includes("/guia") ? ["pt-BR"] : routing.locales);

const HOME = {
  "pt-BR": { title: TITLE, description: DESC },
  en: {
    title: "Caio César Ponte, full-stack, front-end and mobile developer",
    description: "Portfolio of Caio César Ponte, full-stack developer specialized in front-end and mobile: React, React Native, TypeScript, NestJS and PostgreSQL. Fortaleza, Brazil.",
  },
};

/** Título, descrição, endereço nos dois idiomas e imagem de compartilhamento de uma página. */
export function pageMetadata(href: Page, locale: Locale, text: { title: string; description: string } = HOME[locale]): Metadata {
  const at = (l: Locale) => `${SITE_URL}${getPathname({ href, locale: l })}`;
  const image = `/api/og?title=${encodeURIComponent(text.title)}`;
  return {
    title: href === "/" ? { absolute: text.title } : text.title,
    description: text.description,
    alternates: { canonical: at(locale), languages: Object.fromEntries(localesOf(href).map((l) => [l, at(l)])) },
    openGraph: { type: "website", siteName: "Caio César Ponte", locale: locale === "pt-BR" ? "pt_BR" : "en_US", url: at(locale), images: [{ url: image, width: 1200, height: 630, alt: text.title }], ...text },
    twitter: { card: "summary_large_image", images: [image], ...text },
  };
}
