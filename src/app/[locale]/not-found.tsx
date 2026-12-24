import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-3xl md:text-4xl"><span lang="pt-BR">Esta página não existe</span><span className="block text-xl text-muted" lang="en">This page doesn&apos;t exist</span></h1>
      <Link href="/" className="btn-primary mt-8"><span lang="pt-BR">Voltar ao início</span></Link>
    </div>
  );
}
