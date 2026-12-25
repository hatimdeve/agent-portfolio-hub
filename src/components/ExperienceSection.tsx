import { experiences } from '@/data/portfolioData';

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="container max-w-6xl">
        <div className="reveal mb-14 max-w-2xl space-y-4">
          <p className="eyebrow">03 — Experience</p>
          <h2 className="section-heading">Where I’ve worked</h2>
          <p className="section-subheading">From internships in NLP and GenAI to leading production AI at a global automaker.</p>
        </div>

        <ol className="relative">
          {/* rail */}
          <div className="absolute left-[7px] md:left-[calc(220px+7px)] top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" aria-hidden />
          {experiences.map((exp) => (
            <li key={exp.id} className="reveal relative grid md:grid-cols-[220px_1fr] gap-3 md:gap-12 pb-12 last:pb-0 pl-8 md:pl-0">
              {/* date column */}
              <div className="md:text-right md:pr-8 pt-0.5">
                <p className="mono text-xs text-muted-foreground">{exp.date}</p>
                <p className="mono text-[11px] text-muted-foreground/70 mt-1">{exp.location}</p>
              </div>

              {/* dot */}
              <span
                className={`absolute left-0 md:left-[220px] top-1.5 w-[15px] h-[15px] rounded-full border-2 ${
                  exp.current ? 'border-primary bg-primary/30 shadow-[0_0_0_4px_hsl(var(--primary)/0.15)]' : 'border-border bg-background'
                }`}
                aria-hidden
              />

              <div className="surface surface-hover p-6 md:p-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <p className="text-primary font-medium mt-0.5">{exp.company}</p>
                  </div>
                  <span
                    className={`mono text-[11px] rounded-md px-2 py-1 border ${
                      exp.current ? 'border-emerald-400/30 text-emerald-300 bg-emerald-400/10' : 'border-border text-muted-foreground'
                    }`}
                  >
                    {exp.current ? 'Current · ' : ''}
                    {exp.type}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{exp.summary}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 w-1 h-1 rounded-full bg-primary flex-none" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tags.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
