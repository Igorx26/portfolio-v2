import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-tertiary)]">
              Contato
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              Vamos construir algo{" "}
              <span className="font-editorial italic font-normal">
                relevante
              </span>{" "}
              juntos.
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CopyEmailButton
                email={profile.links.emailAddress}
                variant="pill"
              />
              <a
                href={profile.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--ink-contrast)] hover:opacity-90"
              >
                Currículo (PDF)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-5 md:justify-end">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-ink inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" aria-hidden="true" />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-ink inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" aria-hidden="true" />
            </a>
            <a
              href={profile.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-ink inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)]"
            >
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--ink-tertiary)] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.location} — Brasil</p>
        </div>
      </div>
    </footer>
  );
}
