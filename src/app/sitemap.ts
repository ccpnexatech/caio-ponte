import type { MetadataRoute } from "next";
import { TRAILS } from "@/content/guide";
import { BACKSTAGE } from "@/content/profile";
import { getPathname } from "@/i18n/navigation";
import { LESSONS } from "@/lib/guide";
import { localesOf, type Page } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

const PAGES: Page[] = [
  "/",
  "/sobre",
  ...BACKSTAGE.map(({ slug }) => ({ pathname: "/projetos/[slug]" as const, params: { slug } })),
  "/guia",
  ...TRAILS.map(({ slug }) => ({ pathname: "/guia/[trail]" as const, params: { trail: slug } })),
  ...LESSONS.map(({ trail, slug }) => ({ pathname: "/guia/[trail]/[lesson]" as const, params: { trail, lesson: slug } })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((href) => {
    const languages = Object.fromEntries(localesOf(href).map((locale) => [locale, `${SITE_URL}${getPathname({ href, locale })}`]));
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
