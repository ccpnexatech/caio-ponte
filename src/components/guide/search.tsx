"use client";

import { useDeferredValue, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { Link } from "@/i18n/navigation";

export type SearchItem = { trail: string; trailName: string; slug: string; title: string; description: string };

const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Lições com mais palavras da busca. Se nenhuma tem todas, mostra as mais próximas. */
function search(items: SearchItem[], words: string[]) {
  const scored = items.map((item) => {
    const text = plain(`${item.title} ${item.description} ${item.trailName}`);
    return { item, score: words.filter((word) => text.includes(word)).length };
  });
  const best = Math.max(...scored.map(({ score }) => score));
  return best === 0 ? [] : scored.filter(({ score }) => score === best).map(({ item }) => item);
}

/** Busca nas lições pelo título, resumo e trilha. Sem busca, mostra as trilhas. */
export function GuideSearch({ items, children }: { items: SearchItem[]; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const words = plain(useDeferredValue(query)).split(/\s+/).filter(Boolean);
  const found = words.length === 0 ? null : search(items, words);
  return (
    <>
      <form role="search" onSubmit={(event) => event.preventDefault()} className="mt-8 max-w-xl">
        <label htmlFor="busca" className="font-semibold">Buscar no guia</label>
        <span className="relative mt-2 block">
          <Search size={20} aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input id="busca" type="search" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" className="h-14 w-full rounded-control border border-edge bg-surface pl-12 pr-4 text-base text-ink" />
        </span>
        <p className="mt-2 text-sm text-muted">Por exemplo: detox, imagem, publicação ou Claude.</p>
      </form>
      <p role="status" className="mt-6 min-h-6 font-semibold">{found && (found.length === 0 ? "Nenhuma lição com essas palavras. Tente outra." : `${found.length} ${found.length === 1 ? "lição" : "lições"}`)}</p>
      {found ? (
        <ul className="mt-2 divide-y divide-line">
          {found.map((item) => (
            <li key={`${item.trail}/${item.slug}`} className="py-4">
              <Link href={{ pathname: "/guia/[trail]/[lesson]", params: { trail: item.trail, lesson: item.slug } }} className="link text-xl">{item.title}</Link>
              <p className="mt-1 text-muted">{item.trailName}. {item.description}</p>
            </li>
          ))}
        </ul>
      ) : children}
    </>
  );
}
