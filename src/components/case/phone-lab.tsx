"use client";

import { useState } from "react";
import type { Lang } from "@/content/profile";
import { cn } from "@/lib/cn";
import { AppPreview } from "./app-preview";

const STATES = { pt: ["Início", "Carregando", "Sem conexão"], en: ["Home", "Loading", "Offline"] };
const BRANDS = [
  { color: "#6B61C2", name: { pt: "Violeta", en: "Violet" } },
  { color: "#A8410A", name: { pt: "Terracota", en: "Terracotta" } },
  { color: "#1D4ED8", name: { pt: "Azul", en: "Blue" } },
];

/** Celular interativo: troca a marca do cliente e o estado da tela. */
export function PhoneLab({ lang }: { lang: Lang }) {
  const pt = lang === "pt";
  const [step, setStep] = useState(0);
  const [brand, setBrand] = useState(BRANDS[0]);
  return (
    <div className="panel grid items-center gap-8 p-6 md:grid-cols-[1fr_1.618fr] md:p-10">
      <div className="flex justify-center" aria-hidden><AppPreview brand={brand.color} step={step} lang={lang} /></div>
      <div>
        <h2 className="text-2xl">{pt ? "Troque a marca e o estado da tela" : "Change the brand and the screen state"}</h2>
        <p className="mt-2 max-w-text text-muted">{pt ? "Ilustração do padrão, com um cliente fictício. As telas e o código da empresa são privados." : "An illustration of the pattern, with a fictional client. The company's screens and code are private."}</p>
        <fieldset className="mt-6">
          <legend className="font-semibold">{pt ? "Marca do cliente" : "Client brand"}</legend>
          <div className="mt-2 flex gap-2">
            {BRANDS.map((option) => (
              <button key={option.color} type="button" aria-pressed={brand === option} aria-label={option.name[lang]} onClick={() => setBrand(option)} className={cn("size-11 rounded-full border-4", brand === option ? "border-ink" : "border-transparent")} style={{ background: option.color }} />
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="font-semibold">{pt ? "Estado da tela" : "Screen state"}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {STATES[lang].map((state, index) => (
              <button key={state} type="button" aria-pressed={step === index} onClick={() => setStep(index)} className={cn("min-h-11 rounded-control px-4 font-semibold", step === index ? "bg-action text-on-action" : "bg-page hover:bg-line")}>{state}</button>
            ))}
          </div>
        </fieldset>
        <p className="sr-only" aria-live="polite">{STATES[lang][step]}, {brand.name[lang]}</p>
      </div>
    </div>
  );
}
