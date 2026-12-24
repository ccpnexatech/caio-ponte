import type { ReactNode } from "react";

// Realce simples e determinístico (sem dependência): comentários, strings, palavras-chave, tipos.
const KW = /\b(export|async|await|const|let|return|if|throw|try|catch|class|constructor|private|readonly|public|type|function|new|import|from|extends|in)\b/;
const RULES: [RegExp, string][] = [
  [/\/\/.*$/, "#A6A5BD"],
  [/(["'`])(?:\\.|(?!\1).)*\1/, "#F2A979"],
  [/@\w+/, "#C9B8FF"],
  [KW, "#F2A979"],
  [/\b[A-Z][A-Za-z0-9]*\b/, "#A9B8FF"],
  [/\b\d+\b/, "#F2A979"],
];

export function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = line;
  let k = 0;
  while (rest.length) {
    let best: { i: number; len: number; color: string } | null = null;
    for (const [re, color] of RULES) {
      const m = re.exec(rest);
      if (m && (best === null || m.index < best.i)) best = { i: m.index, len: m[0].length, color };
    }
    if (!best) { out.push(rest); break; }
    if (best.i > 0) out.push(rest.slice(0, best.i));
    out.push(<span key={k++} style={{ color: best.color }}>{rest.slice(best.i, best.i + best.len)}</span>);
    rest = rest.slice(best.i + best.len);
  }
  return out;
}

