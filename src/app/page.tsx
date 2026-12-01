import Hero from "@/components/v2/Hero";
import Reveal from "@/components/v2/Reveal";
import { portfolioConfig as c } from "@/config/portfolio.config";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { SiSubstack } from "react-icons/si";

function SectionHead({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 id={id} className="scroll-mt-24 text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <div className="mx-auto max-w-6xl space-y-32 px-5 py-24">
        {/* WORK */}
        <section aria-labelledby="work">
          <SectionHead id="work" eyebrow="01 / Work" title="Keeping critical systems up." />
          <div className="space-y-6">
            {c.experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.08}>
                <article className="panel panel-hover grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
                  <div>
                    <p className="font-mono text-4xl font-semibold text-primary-sky">{job.metric}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{job.metricLabel}</p>
                    <h3 className="mt-6 text-xl font-semibold">{job.company}</h3>
                    <p className="text-muted-foreground">{job.role}</p>
                  </div>
                  <div>
                    <ul className="space-y-3 text-muted-foreground">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-sky" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* VENTURES */}
        <section aria-labelledby="ventures">
          <SectionHead id="ventures" eyebrow="02 / Ventures" title="Infrastructure for underserved markets." />
          <div className="grid gap-6 md:grid-cols-2">
            {c.ventures.map((v, i) => (
              <Reveal key={v.name} delay={i * 0.08}>
                <article className="panel panel-hover h-full p-6 sm:p-8">
                  <p className="eyebrow">{v.kind}</p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight">{v.name}</h3>
                  <p className="mt-4 text-muted-foreground">{v.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {v.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* RESEARCH */}
        <section aria-labelledby="research">
          <SectionHead id="research" eyebrow="03 / Research" title="Precision agriculture, from sensor to API." />
          <div className="divide-y divide-border border-y border-border">
            {c.research.map((r) => (
              <Reveal key={r.title}>
                <div className="flex flex-col gap-2 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{r.kind}</p>
                    <p className="mt-2 max-w-3xl text-lg">{r.title}</p>
                  </div>
                  {r.link && (
                    <a
                      href={r.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-sm text-primary-sky hover:underline"
                    >
                      ResearchGate <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WRITING */}
        <section aria-labelledby="writing">
          <SectionHead id="writing" eyebrow="04 / Writing" title="Field Notes." />
          <div className="grid gap-6 md:grid-cols-2">
            {c.writing.map((w, i) => (
              <Reveal key={w.link} delay={(i % 2) * 0.08}>
                <a
                  href={w.link}
                  target="_blank"
                  rel="noreferrer"
                  className="panel panel-hover group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <h3 className="text-xl font-semibold leading-snug">{w.title}</h3>
                    <p className="mt-3 text-muted-foreground">{w.description}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm text-primary-sky">
                    Read on Substack
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS + EDUCATION */}
        <section className="grid gap-16 lg:grid-cols-2" aria-label="Skills and education">
          <div aria-labelledby="skills">
            <SectionHead id="skills" eyebrow="05 / Skills" title="Toolkit." />
            <div className="space-y-8">
              {c.skills.map((g) => (
                <Reveal key={g.group}>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{g.group}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-md border border-border bg-secondary/40 px-3 py-1.5 text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div aria-labelledby="education">
            <SectionHead id="education" eyebrow="06 / Education" title="Education." />
            <div className="space-y-8 border-l border-border pl-6">
              {c.education.map((e) => (
                <Reveal key={e.degree} className="relative">
                  <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-primary-sky shadow-[0_0_10px_2px_hsl(var(--primary-sky)/0.6)]" />
                  <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                  <h3 className="mt-1 text-xl font-semibold">{e.degree}</h3>
                  <p className="text-muted-foreground">{e.institution} · {e.location}</p>
                  {e.description && <p className="mt-1 text-sm text-muted-foreground">{e.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section aria-labelledby="contact" className="pb-8">
          <SectionHead id="contact" eyebrow="07 / Contact" title="Let's build something." />
          <Reveal>
            <a
              href={`mailto:${c.email}`}
              className="inline-flex items-center gap-3 break-all text-2xl font-semibold tracking-tight transition-colors hover:text-primary-sky sm:text-4xl"
            >
              <Mail className="h-7 w-7 shrink-0" /> {c.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "LinkedIn", href: c.socialLinks.linkedin, icon: <Linkedin className="h-4 w-4" /> },
                { label: "GitHub", href: c.socialLinks.github, icon: <Github className="h-4 w-4" /> },
                { label: "Substack", href: c.socialLinks.external, icon: <SiSubstack className="h-4 w-4" aria-hidden="true" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-primary-sky"
                >
                  {s.icon} {s.label}
                </a>
              ))}
              <a
                href={c.support.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary-sky hover:text-foreground"
              >
                {c.support.title}
              </a>
            </div>
          </Reveal>
        </section>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} {c.name}</span>
          <span>{c.availability}</span>
        </div>
      </footer>
    </>
  );
}
