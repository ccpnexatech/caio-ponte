import { PROFILE, type Lang } from "@/content/profile";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="wrap flex flex-col gap-1 py-8 text-sm text-muted sm:flex-row sm:justify-between">
      <p>© {new Date().getFullYear()} {PROFILE.name}, Fortaleza</p>
      <p>{lang === "pt" ? "Feito com Next.js e Remotion" : "Made with Next.js and Remotion"}</p>
    </footer>
  );
}
