"use client";

import dynamic from "next/dynamic";
import type { Lang } from "@/content/profile";

const loading = () => <div className="aspect-video w-full rounded-panel bg-soft" />;
const DocumentaryPlayer = dynamic(() => import("./players").then((m) => m.DocumentaryPlayer), { ssr: false, loading });
const BackstagePlayer = dynamic(() => import("./players").then((m) => m.BackstagePlayer), { ssr: false, loading });

export function PathVideo({ lang }: { lang: Lang }) {
  return <DocumentaryPlayer lang={lang} label={lang === "pt" ? "Vídeo sobre a trajetória de Caio César Ponte" : "Video about Caio César Ponte's path"} />;
}

export function CaseVideo({ slug, name, lang }: { slug: string; name: string; lang: Lang }) {
  return <BackstagePlayer slug={slug} lang={lang} label={lang === "pt" ? `Vídeo do projeto: ${name}` : `Project video: ${name}`} />;
}
