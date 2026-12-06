import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ApiSpecPreview } from "@/components/ApiSpecPreview";
import { BrowserMockup } from "@/components/BrowserMockup";
import { ProjectGallery } from "@/components/ProjectGallery";
import { TechBadge } from "@/components/TechIcon";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  const pageTitle = project.subtitle
    ? `${project.title} (${project.subtitle})`
    : project.title;

  return {
    title: pageTitle,
    description: project.shortDescription,
    openGraph: {
      title: `${pageTitle} — Igor Martins Silva`,
      description: project.shortDescription,
      ...(project.cover ? { images: [project.cover.src] } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const frameUrl = project.displayUrl ?? project.repoDisplay;
  const hasMediaSection = Boolean(
    (project.gallery && project.gallery.length > 0) ||
      project.cover ||
      (project.endpointsPreview && project.endpointsPreview.length > 0),
  );

  return (
    <article className="mx-auto max-w-[1160px] px-6 py-10 sm:px-10 sm:py-16">
      <Link
        href="/#projetos"
        className="pressable hover-ink inline-flex items-center gap-2 text-sm text-[var(--ink-secondary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para projetos
      </Link>

      {/* Cabeçalho editorial do projeto */}
      <header className="mt-10 flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-10 lg:flex-row lg:items-end">
        <div className="flex min-w-0 items-start gap-4">
          {project.logo && (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-1.5">
              <Image
                src={project.logo}
                alt={`Logo ${project.title}`}
                width={56}
                height={56}
                className="h-full w-full object-contain"
              />
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              <span>{project.category}</span>
              <span>·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h1 className="mt-2 max-w-[20ch] text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-1.5 font-editorial text-xl italic leading-snug text-[var(--ink-secondary)] sm:text-2xl">
                {project.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium leading-none text-[var(--ink-contrast)] hover:opacity-90"
            >
              <span>Ver projeto</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium leading-none text-[var(--ink)] hover:bg-[var(--surface)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>Código no GitHub</span>
          </a>
        </div>
      </header>

      {/* Galeria / Mockup / Especificação REST */}
      {hasMediaSection && (
        <section className="mt-10">
          {project.gallery && project.gallery.length > 0 ? (
            <ProjectGallery screens={project.gallery} displayUrl={frameUrl} />
          ) : project.cover ? (
            <BrowserMockup
              url={frameUrl}
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              fit={project.cover.fit}
              priority
            />
          ) : project.endpointsPreview ? (
            <ApiSpecPreview
              repoDisplay={project.repoDisplay}
              endpoints={project.endpointsPreview}
            />
          ) : null}
        </section>
      )}

      {/* Narrativa + Especificações */}
      <section className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              Sobre o projeto
            </h2>
            <div className="mt-4 max-w-[62ch] space-y-4 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
              {project.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-8">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              Principais destaques
            </h2>
            <ul
              role="list"
              className="mt-4 max-w-[60ch] space-y-2.5 text-sm leading-[1.65] text-[var(--ink-secondary)]"
            >
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span
                    className="mt-2.5 h-px w-3 shrink-0 bg-[var(--ink-tertiary)]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="border-t border-[var(--border)] pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              Tecnologias
            </h2>
            <ul role="list" className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </ul>

            <dl className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[var(--ink-tertiary)]">Categoria</dt>
                <dd className="font-medium text-[var(--ink)]">
                  {project.category}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[var(--ink-tertiary)]">Ano</dt>
                <dd className="font-mono tabular-nums text-[var(--ink)]">
                  {project.year}
                </dd>
              </div>
              {project.liveUrl && project.displayUrl && (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[var(--ink-tertiary)]">Publicação</dt>
                  <dd className="truncate font-mono text-xs text-[var(--accent)]">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {project.displayUrl}
                    </a>
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[var(--ink-tertiary)]">Código-fonte</dt>
                <dd className="truncate font-mono text-xs text-[var(--accent)]">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {project.repoDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      {/* Próximo projeto */}
      {nextProject && nextProject.slug !== project.slug && (
        <nav
          aria-label="Próximo projeto"
          className="mt-20 border-t border-[var(--border-strong)] pt-10"
        >
          <Link
            href={`/projetos/${nextProject.slug}`}
            className="group flex items-end justify-between gap-6"
          >
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                Próximo projeto
              </span>
              <p className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                {nextProject.title}
              </p>
              {nextProject.subtitle && (
                <p className="mt-0.5 font-editorial text-base italic text-[var(--ink-secondary)] sm:text-lg">
                  {nextProject.subtitle}
                </p>
              )}
            </div>
            <ArrowUpRight
              className="arrow-nudge h-6 w-6 shrink-0 text-[var(--ink-tertiary)]"
              aria-hidden="true"
            />
          </Link>
        </nav>
      )}
    </article>
  );
}
