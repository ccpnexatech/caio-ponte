"use client";

import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const NAMES = { "pt-BR": ["PT", "Português"], en: ["EN", "English"] } as const;

/** Troca o idioma sem sair da página. */
export function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname();
  const { slug } = useParams<{ slug?: string }>();
  const router = useRouter();
  // O guia não tem versão em inglês: a troca leva ao início.
  const href = pathname.startsWith("/guia") ? "/" as const : pathname === "/projetos/[slug]" ? { pathname, params: { slug: slug ?? "" } } : pathname as "/" | "/sobre";

  return (
    <div className="flex">
      {routing.locales.map((locale) => (
        <button key={locale} type="button" lang={locale} onClick={() => locale !== current && router.replace(href, { locale })} aria-label={`${NAMES[locale][0]}, ${NAMES[locale][1]}`} aria-current={locale === current ? "true" : undefined}
          className={cn("grid size-11 place-items-center rounded-control text-sm font-semibold hover:bg-soft", locale === current ? "text-ink underline underline-offset-4" : "text-muted")}>
          {NAMES[locale][0]}
        </button>
      ))}
    </div>
  );
}
