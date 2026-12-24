import { Link } from "@/i18n/navigation";

type Trail = { slug: string; name: string };

export function Breadcrumb({ trail, lesson }: { trail: Trail; lesson?: string }) {
  return (
    <nav aria-label="Você está em">
      <ol className="flex flex-wrap items-center gap-x-2 text-muted">
        <li><Link href="/guia" className="link inline-flex min-h-11 items-center">Guia</Link></li>
        <li aria-hidden>/</li>
        {lesson
          ? <li><Link href={{ pathname: "/guia/[trail]", params: { trail: trail.slug } }} className="link inline-flex min-h-11 items-center">{trail.name}</Link></li>
          : <li aria-current="page">{trail.name}</li>}
      </ol>
    </nav>
  );
}
