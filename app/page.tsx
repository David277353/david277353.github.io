import ProjectCard from "@/components/ProjectCard";
import { profile, projects, experience, skills } from "@/data/profile";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14">
      <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold">{profile.name}</a>
          <ul className="hidden gap-6 text-sm text-muted sm:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-foreground">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 sm:py-28">
          <p className="font-mono text-sm text-accent">{profile.location}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
            {profile.title}
            <span className="block text-muted">{profile.tagline}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{profile.intro}</p>
          <p className="mt-4 text-sm font-medium">{profile.status}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.links.resume} className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90">
              Resume (PDF)
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold hover:bg-card">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold hover:bg-card">
              GitHub
            </a>
          </div>
        </section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          {experience.map((e) => (
            <div key={e.role} className="rounded-xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{e.role}</h3>
                <span className="text-sm text-muted">{e.period}</span>
              </div>
              <p className="text-sm text-muted">{e.org}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-6 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-2 text-sm font-semibold">{group}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((s) => (
                    <span key={s} className="rounded-md border border-border bg-card px-2.5 py-1 text-sm">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-xl text-muted">
            Looking for new-grad Data Analyst and BI roles in Ontario and New Brunswick. The fastest way to reach me is LinkedIn.
          </p>
          <div className="mt-6 flex gap-4 text-sm font-medium">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-accent hover:underline">LinkedIn →</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-accent hover:underline">GitHub →</a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted">
        Built with Next.js · Deployed on GitHub Pages
      </footer>
    </>
  );
}
