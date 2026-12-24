"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Backstage, Lang } from "@/content/profile";
import { cn } from "@/lib/cn";
import { highlight } from "@/lib/highlight";

const COPIED_MS = 1800;

export function CodeBlock({ code, lang }: { code: Backstage["code"]; lang: Lang }) {
  const pt = lang === "pt";
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.src);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      // Sem permissão para copiar: o código continua selecionável na tela.
    }
  };
  return (
    <div className="overflow-hidden rounded-2xl bg-code text-on-code">
      <div className="flex items-center justify-between gap-3 px-5 pt-3">
        <span className="min-w-0 break-all font-mono text-sm">{code.file}</span>
        <button type="button" onClick={copy} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control px-3 text-sm font-semibold hover:bg-white/10">
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          <span aria-live="polite">{copied ? (pt ? "Copiado" : "Copied") : pt ? "Copiar" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto py-4 font-mono text-sm leading-relaxed [font-variant-ligatures:none]" tabIndex={0} aria-label={pt ? `Código: ${code.file}` : `Code: ${code.file}`}>
        <code className="block w-max min-w-full">
          {code.src.split("\n").map((line, index) => (
            <span key={index} className={cn("block border-l-[3px] px-5", index === code.focus ? "border-accent bg-accent/15" : "border-transparent")}>{highlight(line)}{"\n"}</span>
          ))}
        </code>
      </pre>
    </div>
  );
}
