import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Ai } from "@/components/home/ai";
import { GuideTeaser } from "@/components/home/guide-teaser";
import { Method } from "@/components/home/method";
import { Opening } from "@/components/home/opening";
import { Path } from "@/components/home/path";
import { Results } from "@/components/home/results";
import { Work } from "@/components/home/work";
import { langOf } from "@/content/profile";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata("/", (await params).locale);
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = langOf(locale);
  return (
    <>
      <Opening lang={lang} />
      <Work lang={lang} />
      <Results lang={lang} />
      <Method lang={lang} />
      <Ai lang={lang} />
      <GuideTeaser lang={lang} />
      <Path lang={lang} />
    </>
  );
}
