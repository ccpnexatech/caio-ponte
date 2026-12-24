"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Lang } from "@/content/profile";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { LocaleSwitcher } from "./locale-switcher";

const T = {
  pt: { menu: "Menu principal", open: "Abrir menu", close: "Fechar menu", work: "Projetos", guide: "Guia", about: "Sobre", contact: "Contato" },
  en: { menu: "Main menu", open: "Open menu", close: "Close menu", work: "Projects", guide: "Guide (in Portuguese)", about: "About", contact: "Contact" },
};

export function Header({ lang }: { lang: Lang }) {
  const t = T[lang];
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      opener.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const item = (active: boolean) => cn("flex min-h-11 items-center rounded-control px-4 font-medium hover:bg-soft", active ? "bg-soft text-ink" : "text-muted");
  const close = () => setOpen(false);
  const links = (
    <>
      <li><Link href={{ pathname: "/", hash: "projetos" }} onClick={close} aria-current={path.startsWith("/projetos") ? "true" : undefined} className={item(path.startsWith("/projetos"))}>{t.work}</Link></li>
      <li><Link href="/guia" locale="pt-BR" hrefLang="pt-BR" onClick={close} aria-current={path.startsWith("/guia") ? "true" : undefined} className={item(path.startsWith("/guia"))}>{t.guide}</Link></li>
      <li><Link href="/sobre" onClick={close} aria-current={path === "/sobre" ? "page" : undefined} className={item(path === "/sobre")}>{t.about}</Link></li>
      <li><a href="#contato" onClick={close} className={item(false)}>{t.contact}</a></li>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-page/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">Caio Ponte</Link>
        <nav id="menu" tabIndex={-1} aria-label={t.menu} className="outline-none">
          <ul className="hidden items-center gap-1 md:flex">{links}<li className="ml-2"><LocaleSwitcher /></li></ul>
          <button ref={opener} type="button" aria-expanded={open} aria-controls="menu-movel" aria-label={open ? t.close : t.open} onClick={() => setOpen((v) => !v)} className="-mr-3 grid size-11 place-items-center rounded-control md:hidden">
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
          {open && (
            <ul id="menu-movel" className="absolute inset-x-0 top-full space-y-1 bg-page px-3 pb-5 pt-1 shadow-[0_32px_48px_-24px_rgb(16_14_34/0.35)] md:hidden">
              {links}
              <li className="px-2 pt-2"><LocaleSwitcher /></li>
            </ul>
          )}
        </nav>
      </div>
    </header>
  );
}
