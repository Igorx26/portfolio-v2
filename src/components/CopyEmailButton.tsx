"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "inline" | "pill";
}

export function CopyEmailButton({
  email,
  variant = "inline",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" aria-hidden="true" />
        )}
        <span className="state-swap">{copied ? "E-mail copiado" : email}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="pressable hover-ink inline-flex items-center gap-1.5 text-sm text-[var(--ink-secondary)] cursor-pointer"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" aria-hidden="true" />
      )}
      <span className="state-swap">{copied ? "Copiado" : "Copiar e-mail"}</span>
    </button>
  );
}
