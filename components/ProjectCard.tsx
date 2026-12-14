import type { Project } from "@/data/profile";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      {p.image ? (
        // Plain <img>: works on GitHub Pages with no image server
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={`${p.title} dashboard`} className="aspect-video w-full object-cover" />
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-accent-soft/50 font-mono text-xs text-muted">
          screenshot goes here
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold">{p.title}</h3>
          {p.inProgress && (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
              In progress
            </span>
          )}
        </div>
        <p className="text-xs text-muted">
          {[p.period, p.role].filter(Boolean).join(" · ")}
        </p>
        <p className="text-sm italic text-muted">{p.question}</p>

        <ul className="list-disc space-y-1 pl-5 text-sm">
          {p.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {p.tools.map((t) => (
            <span key={t} className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted">
              {t}
            </span>
          ))}
        </div>

        {p.repo && (
          <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm font-medium text-accent hover:underline">
            View on GitHub →
          </a>
        )}
      </div>
    </article>
  );
}
