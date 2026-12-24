import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/guide/breadcrumb";
import { TRAILS, USAGE } from "@/content/guide";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { lessonsOf } from "@/lib/guide";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale; trail: string }> };

export const dynamicParams = false;
/** O guia existe só em português. */
export const generateStaticParams = () => TRAILS.map(({ slug }) => ({ locale: "pt-BR", trail: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { trail: slug } = await params;
  const trail = TRAILS.find((t) => t.slug === slug);
  if (!trail) return {};
  return pageMetadata({ pathname: "/guia/[trail]", params: { trail: slug } }, "pt-BR", { title: `${trail.name}: guia com ${lessonsOf(slug).length} lições`, description: `${trail.desc} Lições curtas com exemplos reais dos projetos de Caio César Ponte.` });
}

export default async function TrailPage({ params }: Props) {
  const { locale, trail: slug } = await params;
  setRequestLocale(locale);
  const index = TRAILS.findIndex((t) => t.slug === slug);
  if (index < 0) notFound();
  const trail = TRAILS[index];
  const following = TRAILS[(index + 1) % TRAILS.length];
  return (
    <div className="wrap pb-20 pt-6 md:pt-10">
      <Breadcrumb trail={trail} />
      <h1 className="mt-6 text-4xl md:text-5xl">{trail.name}</h1>
      <p className="mt-4 max-w-text text-xl text-muted">{trail.desc}</p>
      <ol className="mt-10 max-w-4xl divide-y divide-line">
        {lessonsOf(slug).map((lesson) => (
          <li key={lesson.slug} className="relative grid grid-cols-[2.5rem_1fr] gap-x-3 rounded-2xl py-5 hover:bg-soft md:grid-cols-[3.5rem_1fr] md:px-4">
            <span aria-hidden className="font-display text-2xl font-semibold text-action">{lesson.number}</span>
            <div>
              <h2 className="text-xl"><Link href={{ pathname: "/guia/[trail]/[lesson]", params: { trail: slug, lesson: lesson.slug } }} className="after:absolute after:inset-0 after:rounded-2xl">{lesson.title}</Link></h2>
              <p className="mt-1 text-muted">{lesson.description}</p>
              <p className="mt-2 text-sm font-semibold">{USAGE[lesson.usage]}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href={{ pathname: "/guia/[trail]", params: { trail: following.slug } }} className="panel mt-14 block max-w-4xl p-7 hover:bg-line">
        <span className="text-muted">Próxima trilha</span><span className="mt-1 block font-display text-2xl font-semibold tracking-tight">{following.name}</span>
      </Link>
    </div>
  );
}
