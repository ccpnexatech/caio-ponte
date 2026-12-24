"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import type { Lang } from "@/content/profile";
import { useNear } from "@/lib/use-near";

const loading = () => <div className="aspect-video w-full rounded-panel bg-soft" />;
const DocumentaryPlayer = dynamic(() => import("./players").then((m) => m.DocumentaryPlayer), { ssr: false, loading });
const BackstagePlayer = dynamic(() => import("./players").then((m) => m.BackstagePlayer), { ssr: false, loading });

/** O player é pesado: só é baixado quando a pessoa chega perto dele. */
function WhenNear({ label, lang, children }: { label: string; lang: Lang; children: ReactNode }) {
  const { place, near, show } = useNear<HTMLDivElement>();
  return (
    <div ref={place}>
      {near ? children : (
        <section aria-label={label} className="grid aspect-video w-full place-items-center rounded-panel bg-soft">
          <button type="button" onClick={show} className="btn-primary">{lang === "pt" ? "Carregar o vídeo" : "Load the video"}</button>
        </section>
      )}
    </div>
  );
}

export function PathVideo({ lang }: { lang: Lang }) {
  const label = lang === "pt" ? "Vídeo sobre a trajetória de Caio César Ponte" : "Video about Caio César Ponte's path";
  return <WhenNear label={label} lang={lang}><DocumentaryPlayer lang={lang} label={label} /></WhenNear>;
}

export function CaseVideo({ slug, name, lang }: { slug: string; name: string; lang: Lang }) {
  const label = lang === "pt" ? `Vídeo do projeto: ${name}` : `Project video: ${name}`;
  return <WhenNear label={label} lang={lang}><BackstagePlayer slug={slug} lang={lang} label={label} /></WhenNear>;
}
