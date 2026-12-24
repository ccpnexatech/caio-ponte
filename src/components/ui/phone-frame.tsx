import { cn } from "@/lib/cn";

/** Moldura de celular. A altura vem do conteúdo, então nenhuma tela é esticada. */
export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[2rem] bg-[#100e22] p-1.5 shadow-[0_32px_64px_-32px_rgb(16_14_34/0.6)]", className)}>
      <div className="relative overflow-hidden rounded-[1.65rem] bg-white">{children}</div>
    </div>
  );
}
