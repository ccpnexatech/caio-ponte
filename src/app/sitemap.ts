import type { MetadataRoute } from "next";
import { BACKSTAGE } from "@/content/profile";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Page } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

const PAGES: Page[] = ["/", "/sobre", ...BACKSTAGE.map(({ slug }) => ({ pathname: "/projetos/[slug]" as const, params: { slug } }))];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((href) => {
    const languages = Object.fromEntries(routing.locales.map((locale) => [locale, `${SITE_URL}${getPathname({ href, locale })}`]));
    return Object.values(languages).map((url) => ({ url, changeFrequency: "monthly" as const, priority: href === "/" ? 1 : 0.8, alternates: { languages } }));
  });
}
