import { Linkedin } from "lucide-react";
import { PROFILE, type Lang } from "@/content/profile";
import { cn } from "@/lib/cn";

/** A ação principal do site: falar com o Caio no LinkedIn. */
export function LinkedInButton({ lang, className = "btn-primary" }: { lang: Lang; className?: string }) {
  return (
    <a href={PROFILE.linkedin} rel="noopener noreferrer" className={cn(className)}>
      <Linkedin size={18} aria-hidden />
      {lang === "pt" ? "Conectar no LinkedIn" : "Connect on LinkedIn"}
    </a>
  );
}
