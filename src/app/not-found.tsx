import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1160px] flex-col items-start px-6 py-28 sm:px-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-tertiary)]">
        404
      </p>
      <h1 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)]">
        Página não encontrada
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
        O conteúdo que você tentou acessar não existe ou foi movido.
      </p>
      <Link
        href="/"
        className="pressable mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar ao início
      </Link>
    </div>
  );
}
