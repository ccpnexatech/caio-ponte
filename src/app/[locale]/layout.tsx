import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Contact } from "@/components/layout/contact";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { A11yBar } from "@/components/a11y/a11y-bar";
import { PrefsProvider, PREFS_BOOT } from "@/components/a11y/prefs";
import { personSchema, websiteSchema } from "@/lib/structured-data";
import { fontSans, fontDisplay, fontMono, fontLegible } from "@/lib/fonts";
import { langOf } from "@/content/profile";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);
  const lang = langOf(locale);

  return (
    <html lang={locale} className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} ${fontLegible.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <PrefsProvider>
            <A11yBar />
            <Header lang={lang} />
            <main id="conteudo" tabIndex={-1} className="outline-none">
              {children}
              <Contact lang={lang} />
            </main>
            <Footer lang={lang} />
          </PrefsProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
