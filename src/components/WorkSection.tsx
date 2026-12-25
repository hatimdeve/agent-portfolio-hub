import { useState } from 'react';
import { GitBranch, MessageSquareCode, Library, BarChart3, ScanEye, Check } from 'lucide-react';
import { caseStudies } from '@/data/portfolioData';

const icons = { GitBranch, MessageSquareCode, Library, BarChart3, ScanEye };

export const WorkSection = () => {
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const active = caseStudies.find((c) => c.id === activeId)!;
  const ActiveIcon = icons[active.icon];

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container max-w-6xl">
        <div className="reveal mb-14 max-w-3xl space-y-4">
          <p className="eyebrow">01 — Enterprise work</p>
          <h2 className="section-heading">What I’m building at Alten × Stellantis</h2>
          <p className="section-subheading">
            Five production workstreams for Stellantis engineering, after-sales and quality teams, spanning GenAI, interpretable ML, data
            engineering and BI.
          </p>
        </div>

        <div className="reveal grid lg:grid-cols-[320px_1fr] gap-6">
          {/* Tabs */}
          <div role="tablist" aria-label="Case studies" className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
            {caseStudies.map((c) => {
              const Icon = icons[c.icon];
              const selected = c.id === activeId;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(c.id)}
                  className={`flex-none lg:flex-auto text-left rounded-xl border px-4 py-3.5 transition-all duration-200 flex items-start gap-3 min-w-[240px] lg:min-w-0 ${
                    selected
                      ? 'border-primary/50 bg-primary/10'
                      : 'border-border bg-card/40 hover:border-border hover:bg-card'
                  }`}
                >
                  <Icon className={`w-5 h-5 mt-0.5 flex-none ${selected ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span>
                    <span className={`block text-sm font-medium leading-snug ${selected ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {c.title.split(' — ')[0]}
                    </span>
                    <span className="block mono text-[11px] text-muted-foreground/80 mt-1">{c.period}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <article key={active.id} role="tabpanel" className="surface p-6 md:p-10 animate-fade-in relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="relative space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow">
                  <ActiveIcon className="w-4 h-4" /> {active.kicker}
                </span>
                <span className="mono text-xs text-muted-foreground">{active.period}</span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-semibold">{active.title}</h3>
                <p className="text-muted-foreground leading-relaxed border-l-2 border-primary/60 pl-4">
                  <span className="text-foreground font-medium">The problem: </span>
                  {active.problem}
                </p>
              </div>

              <ul className="space-y-3">
                {active.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm md:text-[15px] leading-relaxed text-foreground/90">
                    <Check className="w-4 h-4 mt-1 flex-none text-[hsl(var(--accent-2))]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                <span className="sr-only">Technologies:</span>
                {active.tags.map((t) => (
                  <span key={t} className="tech-tag mt-4">{t}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
