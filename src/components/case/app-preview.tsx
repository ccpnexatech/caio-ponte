"use client";

import { AppScreen } from "@/remotion/kit/app-screen";
import { PhoneFrame } from "@/components/ui/phone-frame";
import type { Lang } from "@/content/profile";

/** O app white-label com a marca de um cliente fictício. */
export function AppPreview({ brand, step, lang }: { brand: string; step: number; lang: Lang }) {
  return (
    <PhoneFrame className="w-[252px]">
      <div className="relative h-[496px]"><AppScreen brand={brand} step={step} lang={lang} /></div>
    </PhoneFrame>
  );
}
