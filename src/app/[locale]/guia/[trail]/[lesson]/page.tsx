import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/guide/breadcrumb";
import { Markdown } from "@/components/guide/markdown";
import { GUIDE_UPDATED, TRAILS, USAGE } from "@/content/guide";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { findLesson, LESSONS, lessonsOf } from "@/lib/guide";
import { pageMetadata } from "@/lib/metadata";
import { lessonSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: Locale; trail: string; lesson: string }> };

export const dynamicParams = false;
/** O guia existe só em português. */
export const generateStaticParams = () => LESSONS.map(({ trail, slug }) => ({ locale: "pt-BR", trail, lesson: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { trail, lesson: slug } = await params;
  const lesson = findLesson(trail, slug);
  if (!lesson) return {};
  return pageMetadata({ pathname: "/guia/[trail]/[lesson]", params: { trail, lesson: slug } }, "pt-BR", { title: lesson.title, description: lesson.description });
}

export default async function LessonPage({ params }: Props) {
  const { locale, trail: trailSlug, lesson: slug } = await params;
  setRequestLocale(locale);
  const lesson = findLesson(trailSlug, slug);
  const trail = TRAILS.find((t) => t.slug === trailSlug);
  if (!lesson || !trail) notFound();
  const following = LESSONS[LESSONS.indexOf(lesson) + 1] ?? LESSONS[0];
  const updated = new Date(`${GUIDE_UPDATED}T12:00:00Z`).toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "America/Fortaleza" });
  return (
    <div className="wrap grid gap-12 pb-20 pt-6 md:pt-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lessonSchema(lesson, trail.name)).replace(/</g, "\\u003c") }} />
      <div aria-hidden className="reading fixed inset-x-0 top-0 z-50 h-1 origin-left bg-action" />
      <article className="min-w-0 max-w-[42.5rem]">
        <Breadcrumb trail={trail} lesson={lesson.title} />
        <h1 className="mt-6 text-4xl">{lesson.title}</h1>
        <p className="mt-4 text-xl text-muted">{lesson.description}</p>
        <p className="mt-5 text-sm"><span className="inline-block rounded-full bg-soft px-3 py-1 font-semibold">{USAGE[lesson.usage]}</span> <span className="ml-2 text-muted">Lição {lesson.number} de {lessonsOf(trailSlug).length}, atualizada em {updated}</span></p>
        <div className="mt-8"><Markdown>{lesson.body}</Markdown></div>
        <Link href={{ pathname: "/guia/[trail]/[lesson]", params: { trail: following.trail, lesson: following.slug } }} className="panel mt-14 block p-7 hover:bg-line">
          <span className="text-muted">Próxima lição</span><span className="mt-1 block font-display text-2xl font-semibold tracking-tight">{following.title}</span>
        </Link>
      </article>
      <nav aria-label={`Lições de ${trail.name}`} className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
        <p className="px-3 font-semibold">{trail.name}</p>
        <ol className="mt-2">
          {lessonsOf(trailSlug).map((item) => (
            <li key={item.slug}><Link href={{ pathname: "/guia/[trail]/[lesson]", params: { trail: trailSlug, lesson: item.slug } }} aria-current={item === lesson ? "page" : undefined} className={cn("block rounded-control px-3 py-2.5 leading-snug hover:bg-soft", item === lesson ? "bg-soft font-semibold" : "text-muted")}>{item.title}</Link></li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
