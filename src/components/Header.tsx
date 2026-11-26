"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Competências", href: "/#competencias" },
  { label: "Trajetória", href: "/#trajetoria" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="header-chrome sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          className="pressable text-sm font-medium tracking-[-0.015em] text-[var(--ink)]"
          onClick={() => setMobileOpen(false)}
        >
          Igor Martins Silva
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegação principal"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover-ink text-sm text-[var(--ink-secondary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-secondary)] hover:bg-[var(--surface)] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Linha sutil de separação que desaparece nas bordas */}
      <div
        className="mx-auto h-px max-w-[1160px] bg-gradient-to-r from-transparent via-[var(--border)] to-transparent"
        aria-hidden="true"
      />

      {mobileOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-b border-[var(--border)] bg-[var(--bg)] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="pressable block rounded-lg px-3 py-2.5 text-sm text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
