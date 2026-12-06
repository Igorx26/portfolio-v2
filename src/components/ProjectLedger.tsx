"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectDomain } from "@/data/projects";
import { TechIcon } from "@/components/TechIcon";

type FilterOption = "Todos" | ProjectDomain;

const FILTER_ORDER: FilterOption[] = [
  "Todos",
  "Back-end & APIs",
  "Full-Stack",
  "Front-end",
  "Desktop",
];

interface ProjectLedgerProps {
  projects: Project[];
  startIndex?: number;
}

export function ProjectLedger({
  projects,
  startIndex = 3,
}: ProjectLedgerProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("Todos");

  const availableFilters = FILTER_ORDER.filter(
    (option) =>
      option === "Todos" || projects.some((p) => p.domain === option),
  );

  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((project) => project.domain === activeFilter);

  const countFor = (option: FilterOption) =>
    option === "Todos"
      ? projects.length
      : projects.filter((p) => p.domain === option).length;

  return (
    <div className="mt-16 pt-4 sm:mt-20">
      <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
            Demais Projetos
          </span>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
            Outros{" "}
            <span className="font-editorial italic font-normal">trabalhos</span>
          </h3>
        </div>

        <div
          role="group"
          aria-label="Filtrar demais projetos por área"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {availableFilters.map((option) => {
            const isSelected = option === activeFilter;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(option)}
                className={`pressable inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium leading-none cursor-pointer ${
                  isSelected
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ink-contrast)]"
                    : "border-[var(--border)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{option}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected
                      ? "opacity-80"
                      : "text-[var(--ink-tertiary)]"
                  }`}
                >
                  {countFor(option)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ol role="list" className="border-t border-[var(--border)]">
        {filteredProjects.map((project, idx) => {
          const globalIndex = projects.findIndex(
            (item) => item.slug === project.slug,
          );
          const displayNumber = String(
            startIndex + (globalIndex >= 0 ? globalIndex : idx) + 1,
          ).padStart(2, "0");

          const visibleTechs = project.technologies.slice(0, 3);
          const remainingCount = project.technologies.length - visibleTechs.length;

          return (
            <li key={project.slug} className="border-b border-[var(--border)]">
              <Link
                href={`/projetos/${project.slug}`}
                className="group grid grid-cols-1 gap-3 py-5 transition-colors hover:bg-[var(--surface)]/70 sm:-mx-4 sm:rounded-xl sm:px-4 md:grid-cols-12 md:items-center md:gap-6"
              >
                {/* Índice + Ano + Domínio */}
                <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--ink-tertiary)] md:col-span-3">
                  <span className="tabular-nums text-[var(--ink-secondary)]">
                    {displayNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{project.domain}</span>
                </div>

                {/* Título + Resumo */}
                <div className="md:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h4 className="text-base font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-[17px]">
                      {project.title}
                    </h4>
                    {project.liveUrl && (
                      <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium leading-none text-[var(--accent)]">
                        Online
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm leading-[1.6] text-[var(--ink-secondary)]">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Stack + Seta */}
                <div className="flex items-center justify-between gap-4 pt-1 md:col-span-4 md:justify-end md:pt-0">
                  <ul
                    role="list"
                    aria-label={`Tecnologias de ${project.title}`}
                    className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 md:justify-end"
                  >
                    {visibleTechs.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs leading-none text-[var(--ink-secondary)]"
                      >
                        <TechIcon
                          name={tech}
                          className="h-3.5 w-3.5 shrink-0 text-[var(--ink-tertiary)]"
                        />
                        <span>{tech}</span>
                      </li>
                    ))}
                    {remainingCount > 0 && (
                      <li className="font-mono text-[11px] leading-none tabular-nums text-[var(--ink-tertiary)]">
                        +{remainingCount}
                      </li>
                    )}
                  </ul>

                  <ArrowUpRight
                    className="arrow-nudge h-4 w-4 shrink-0 text-[var(--ink-tertiary)]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
