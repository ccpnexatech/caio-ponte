import Image from "next/image";
import { pick, type Lang, type Shot as ShotData } from "@/content/profile";
import { cn } from "@/lib/cn";
import { PhoneFrame } from "./phone-frame";

/** Uma tela real do projeto: em pé vai na moldura de celular, deitada vira uma janela. */
export function Shot({ shot, lang, className, sizes, decorative = false }: { shot: ShotData; lang: Lang; className?: string; sizes: string; decorative?: boolean }) {
  const image = <Image src={shot.src} width={shot.width} height={shot.height} alt={decorative ? "" : pick(shot.alt, lang)} sizes={sizes} className="h-auto w-full" />;
  if (shot.height > shot.width) return <PhoneFrame className={className}>{image}</PhoneFrame>;
  return <div className={cn("overflow-hidden rounded-2xl shadow-[0_32px_64px_-32px_rgb(16_14_34/0.5)]", className)}>{image}</div>;
}
