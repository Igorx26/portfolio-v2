import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { education, experiences, profile, skills } from "@/data/profile";
import { archiveProjects, featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectLedger } from "@/components/ProjectLedger";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
      {/* ====================================================================
          HERO — EDITORIAL ARQUITETÔNICO
          ==================================================================== */}
      <section className="pb-20 pt-12 sm:pb-28 sm:pt-20">
        <div className="hero-meta flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
          <span>Portfólio · 2026</span>
          <span>
            {profile.availability} · {profile.location}
          </span>
        </div>

        <h1 className="hero-lead mt-10 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ink)] sm:mt-14">
          Engenharia de software e soluções orientadas a{" "}
          <span className="font-editorial italic font-normal text-[var(--accent)]">
            dados.
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-1 items-end gap-10 md:grid-cols-12 sm:mt-14">
          <div className="hero-support-1 md:col-span-7">
            <p className="max-w-[56ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-lg">
              {profile.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--ink-contrast)] hover:opacity-90"
              >
                Download CV
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="#projetos"
                className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                Ver projetos
                <ArrowDownRight
                  className="h-4 w-4 text-[var(--ink-tertiary)]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="hero-support-2 flex flex-col gap-3 border-t border-[var(--border)] pt-6 md:col-span-5 md:items-end md:border-t-0 md:pt-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-ink inline-flex items-center gap-1"
              >
                GitHub
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--ink-tertiary)]"
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-ink inline-flex items-center gap-1"
              >
                LinkedIn
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--ink-tertiary)]"
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-ink inline-flex items-center gap-1"
              >
                WhatsApp
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--ink-tertiary)]"
                  aria-hidden="true"
                />
              </a>
            </div>
            <CopyEmailButton email={profile.links.emailAddress} />
          </div>
        </div>
      </section>

      {/* ====================================================================
          01 — PROJETOS SELECIONADOS + ACERVO EM LEDGER
          ==================================================================== */}
      <section
        id="projetos"
        className="scroll-mt-20 border-t border-[var(--border-strong)] py-20 sm:py-24"
      >
        <div className="mb-10 grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
              01 / Projetos
            </span>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              Trabalhos{" "}
              <span className="font-editorial italic font-normal">
                selecionados
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-5 md:justify-self-end md:text-right">
            Sistemas Full-Stack, IA aplicada e aplicações em produção em
            destaque, seguidos pelos demais projetos do meu portfólio.
          </p>
        </div>

        <div className="border-b border-[var(--border)]">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <ProjectLedger
          projects={archiveProjects}
          startIndex={featuredProjects.length}
        />
      </section>

      {/* ====================================================================
          02 — SOBRE
          ==================================================================== */}
      <section
        id="sobre"
        className="scroll-mt-20 border-t border-[var(--border-strong)] py-20 sm:py-24"
      >
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
              02 / Sobre
            </span>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              Perfil
            </h2>

            <figure className="mt-8">
              <div className="overflow-hidden rounded-2xl bg-[var(--surface)]">
                <Image
                  src="/images/sobre.jpg"
                  alt="Retrato de Igor Martins Silva"
                  width={480}
                  height={560}
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-[var(--ink-tertiary)]">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-8 md:pt-10">
            <p className="max-w-[52ch] text-xl font-normal leading-[1.5] tracking-[-0.015em] text-[var(--ink)] sm:text-2xl">
              Da infraestrutura de TI à engenharia de software e dados — foco em
              sistemas claros, sustentáveis e orientados ao negócio.
            </p>

            <div className="mt-8 max-w-[62ch] space-y-5 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                  Cargo atual
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  Programador Júnior · M3 DATACODE
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                  Graduação
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  ADS — IFS (5º período)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                  Especialidades
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  Full-Stack · Power BI · SQL Server
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ====================================================================
          03 — COMPETÊNCIAS (LEDGER TIPOGRÁFICO, SEM CARDS GENÉRICOS)
          ==================================================================== */}
      <section
        id="competencias"
        className="scroll-mt-20 border-t border-[var(--border-strong)] py-20 sm:py-24"
      >
        <div className="mb-12 grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
              03 / Competências
            </span>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              Base{" "}
              <span className="font-editorial italic font-normal">técnica</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-6 md:justify-self-end md:text-right">
            Combinação entre desenvolvimento web Full-Stack, modelagem de dados
            corporativos e vivência prática em infraestrutura.
          </p>
        </div>

        <ol
          role="list"
          className="grid grid-cols-1 border-t border-[var(--border)] md:grid-cols-2"
        >
          {skills.map((skill, index) => (
            <li
              key={skill.id}
              className={`border-b border-[var(--border)] py-7 ${
                index % 2 === 0 ? "md:pr-10" : "md:border-l md:pl-10"
              }`}
            >
              <div className="flex items-center justify-between gap-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                <span className="tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{skill.category}</span>
              </div>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-[var(--ink)]">
                {skill.title}
              </h3>
              <p className="mt-2 max-w-[46ch] text-sm leading-[1.65] text-[var(--ink-secondary)]">
                {skill.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ====================================================================
          04 — TRAJETÓRIA (EXPERIÊNCIA & FORMAÇÃO EM LEDGER)
          ==================================================================== */}
      <section
        id="trajetoria"
        className="scroll-mt-20 border-t border-[var(--border-strong)] py-20 sm:py-24"
      >
        <div className="mb-12">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
            04 / Trajetória
          </span>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Experiência &amp;{" "}
            <span className="font-editorial italic font-normal">Formação</span>
          </h2>
        </div>

        {/* Experiência Profissional */}
        <div>
          <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
            Experiência Profissional
          </h3>
          <ol role="list" className="border-t border-[var(--border)]">
            {experiences.map((exp) => (
              <li
                key={`${exp.company}-${exp.period}`}
                className="grid grid-cols-1 gap-2 border-b border-[var(--border)] py-6 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-center gap-2.5 md:col-span-4 md:items-start">
                  <span className="font-mono text-sm font-medium tabular-nums text-[var(--ink-secondary)]">
                    {exp.period}
                  </span>
                  {exp.current && (
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
                      Atual
                    </span>
                  )}
                </div>

                <div className="md:col-span-8">
                  <h4 className="text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
                    {exp.role}{" "}
                    <span className="font-normal text-[var(--ink-secondary)]">
                      — {exp.company}
                    </span>
                  </h4>

                  {exp.highlights && (
                    <ul
                      role="list"
                      className="mt-3 max-w-[60ch] space-y-1.5 text-sm leading-[1.65] text-[var(--ink-secondary)]"
                    >
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span
                            className="mt-2.5 h-px w-2.5 shrink-0 bg-[var(--ink-tertiary)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Formação & Cursos */}
        <div className="mt-16">
          <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
            Formação Acadêmica &amp; Cursos
          </h3>
          <ol role="list" className="border-t border-[var(--border)]">
            {education.map((edu) => (
              <li
                key={`${edu.institution}-${edu.course}`}
                className="grid grid-cols-1 gap-1.5 border-b border-[var(--border)] py-5 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[var(--ink-secondary)] md:col-span-4">
                  {edu.status}
                </span>
                <div className="md:col-span-8">
                  <h4 className="text-sm font-medium text-[var(--ink)] sm:text-base">
                    {edu.course}
                  </h4>
                  <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                    {edu.institution}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
