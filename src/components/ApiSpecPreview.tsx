import type { ProjectEndpoint } from "@/data/projects";

interface ApiSpecPreviewProps {
  repoDisplay: string;
  endpoints: ProjectEndpoint[];
}

const METHOD_STYLES: Record<ProjectEndpoint["method"], string> = {
  GET: "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]",
  POST: "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]",
  PUT: "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)]",
  PATCH:
    "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)]",
  DELETE:
    "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-tertiary)]",
};

export function ApiSpecPreview({
  repoDisplay,
  endpoints,
}: ApiSpecPreviewProps) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] p-3 sm:p-5">
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-frame)]">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          </div>
          <div className="truncate font-mono text-xs text-[var(--ink-tertiary)]">
            {repoDisplay}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-tertiary)]">
            REST Spec
          </span>
        </div>

        <div className="p-5 sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              Principais rotas &amp; contratos HTTP
            </h2>
            <span className="font-mono text-xs tabular-nums text-[var(--ink-tertiary)]">
              {endpoints.length} rotas selecionadas
            </span>
          </div>

          <ul
            role="list"
            className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
          >
            {endpoints.map((endpoint) => (
              <li
                key={`${endpoint.method}-${endpoint.path}`}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className={`inline-flex w-14 shrink-0 justify-center rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium ${METHOD_STYLES[endpoint.method]}`}
                  >
                    {endpoint.method}
                  </span>
                  <code className="break-all font-mono text-xs font-medium text-[var(--ink)] sm:text-[13px]">
                    {endpoint.path}
                  </code>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-right sm:text-[13px]">
                  {endpoint.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
