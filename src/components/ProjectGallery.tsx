"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectScreen } from "@/data/projects";
import { BrowserMockup } from "@/components/BrowserMockup";

interface ProjectGalleryProps {
  screens: ProjectScreen[];
  displayUrl: string;
}

export function ProjectGallery({ screens, displayUrl }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = screens[activeIndex] ?? screens[0];

  if (!active) return null;

  return (
    <div className="space-y-4">
      <BrowserMockup
        url={displayUrl}
        src={active.src}
        alt={active.alt}
        width={active.width}
        height={active.height}
        fit={active.fit}
        priority
      />

      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm text-[var(--ink-secondary)]">{active.caption}</p>
        <span className="font-mono text-xs font-medium tabular-nums text-[var(--ink-tertiary)]">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(screens.length).padStart(2, "0")}
        </span>
      </div>

      {screens.length > 1 && (
        <div
          className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4"
          role="tablist"
          aria-label="Telas do projeto"
        >
          {screens.map((screen, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={screen.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`pressable overflow-hidden rounded-xl border bg-[var(--surface)] text-left cursor-pointer ${
                  isSelected
                    ? "border-[var(--ink)] opacity-100"
                    : "border-[var(--border)] opacity-60 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    sizes="240px"
                    className={
                      screen.fit === "contain"
                        ? "h-full w-full object-contain p-1.5"
                        : "h-full w-full object-cover object-top"
                    }
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
