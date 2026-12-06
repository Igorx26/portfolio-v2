import Image from "next/image";

interface BrowserMockupProps {
  url: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  priority?: boolean;
}

export function BrowserMockup({
  url,
  src,
  alt,
  width,
  height,
  fit = "cover",
  priority = false,
}: BrowserMockupProps) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] p-3 sm:p-5">
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-frame)]">
        <div
          className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5"
          aria-hidden="true"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          </div>
          <div className="mx-auto max-w-xs flex-1 truncate text-center font-mono text-xs text-[var(--ink-tertiary)]">
            {url}
          </div>
          <div className="w-8" />
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface)]">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 1080px"
            className={
              fit === "contain"
                ? "h-full w-full object-contain p-3 sm:p-5"
                : "h-full w-full object-cover object-top"
            }
          />
        </div>
      </div>
    </div>
  );
}
