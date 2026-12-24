import { METHOD, pick, type Lang } from "@/content/profile";

export function Method({ lang }: { lang: Lang }) {
  return (
    <section aria-labelledby="metodo-t" className="bg-soft py-16 lg:py-24">
      <div className="wrap">
        <h2 id="metodo-t" className="text-3xl md:text-4xl">{lang === "pt" ? "Como um pedido vira aplicativo" : "How a request becomes an app"}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD.map(({ title, text }, index) => (
            <li key={title.pt}>
              <span aria-hidden className="block h-1.5 rounded-full bg-line"><span className="fill block h-full origin-left rounded-full bg-action" style={{ width: `${(index + 1) * 25}%` }} /></span>
              <h3 className="mt-5 text-xl">{pick(title, lang)}</h3>
              <p className="mt-2 text-muted">{pick(text, lang)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
