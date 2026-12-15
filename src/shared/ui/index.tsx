/**
 * Shared UI primitives so every lane looks like one app. OWNED BY THE ORCHESTRATOR.
 * Use these instead of restyling buttons/cards per lane. Request additions.
 */
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { getVerifiedCitations } from "@/shared/citations";
import type { CitationId } from "@/shared/types";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  const styles = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700",
    secondary: "border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800",
    ghost: "hover:bg-zinc-100 dark:hover:bg-zinc-800",
    danger: "bg-red-600 text-white hover:bg-red-700",
  }[variant];
  return (
    <button
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600",
        styles,
        className,
      )}
      {...props}
    />
  );
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx("rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4", className)}
      {...props}
    />
  );
}

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "good" | "warn" | "bad" | "info";
  children: ReactNode;
}) {
  const styles = {
    neutral: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    good: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    warn: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    bad: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    info: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  }[tone];
  return <span className={cx("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", styles)}>{children}</span>;
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}

/** The ONE way to show sources. Renders only verified citations; renders nothing if none. */
export function Sources({ ids, label = "Sources" }: { ids: CitationId[]; label?: string }) {
  const cites = getVerifiedCitations([...new Set(ids)]);
  if (cites.length === 0) return null;
  return (
    <details className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
      <summary className="cursor-pointer select-none">
        {label} ({cites.length})
      </summary>
      <ol className="mt-1 list-decimal space-y-1 pl-5">
        {cites.map((c) => (
          <li key={c.id}>
            {c.authors} ({c.year}). {c.title}. <em>{c.journal}</em>.{" "}
            <a className="underline" href={c.url} target="_blank" rel="noreferrer">
              {c.doi ? `doi:${c.doi}` : `PMID ${c.pmid}`}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
