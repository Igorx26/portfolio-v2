import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { TechIcon } from "@/components/TechIcon";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/projetos/${project.slug}`}
      className="group block border-t border-[var(--border)] py-10 sm:py-14"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Coluna de mídia em passe-partout editorial */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[var(--surface)] p-3 sm:p-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-frame)]">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                sizes="(max-width: 1024px) 100vw, 640px"
                className="gallery-zoom-img h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Coluna editorial de texto */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
              <span className="tabular-nums">
                {number} — {project.category}
              </span>
              <span className="tabular-nums">{project.year}</span>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                {project.title}
              </h3>
              <ArrowUpRight
                className="arrow-nudge h-5 w-5 shrink-0 text-[var(--ink-tertiary)]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 max-w-[46ch] text-sm leading-[1.7] text-[var(--ink-secondary)] sm:text-[15px]">
              {project.shortDescription}
            </p>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <ul
              className="flex flex-wrap gap-x-4 gap-y-2"
              aria-label="Tecnologias utilizadas"
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-secondary)]"
                >
                  <TechIcon
                    name={tech}
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ink-tertiary)]"
                  />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>

            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)]">
              Explorar estudo de caso
              <ArrowUpRight
                className="arrow-nudge h-3.5 w-3.5 text-[var(--ink-tertiary)]"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
