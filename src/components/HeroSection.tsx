import { Github, Linkedin, Mail, MapPin, ArrowRight } from 'lucide-react';
import profileImage from '@/assets/cv.jpeg';
import { profile, stats } from '@/data/portfolioData';

const focus = ['Multi-agent systems', 'RAG & MCP', 'Text-to-SQL', 'LLM evaluation', 'Databricks & PySpark', 'n8n automation'];

export const HeroSection = () => {
  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-primary/15 blur-[120px] pointer-events-none" />
      <div className="absolute top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[hsl(var(--accent-2)/0.08)] blur-[120px] pointer-events-none" />

      <div className="container relative max-w-6xl">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-14 lg:gap-16 items-center">
          {/* Text */}
          <div className="space-y-8">
            <div className="animate-fade-up flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Currently at {profile.currently}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" /> {profile.location}
              </span>
            </div>

            <div className="space-y-5 animate-fade-up delay-100">
              <p className="eyebrow">Data Scientist · Agentic AI & Automation</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95]">
                {profile.firstName} {profile.lastName}
                <span className="block mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-muted-foreground font-medium">
                  I build <span className="gradient-text">AI agents</span> that ship to production.
                </span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
                {profile.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 animate-fade-up delay-200">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
                style={{ background: 'var(--gradient-primary)' }}
              >
                See my work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-5 py-3 text-sm font-medium hover:border-primary/50 transition-colors"
              >
                <Mail className="w-4 h-4" /> Contact me
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>

            <ul className="flex flex-wrap gap-2 animate-fade-up delay-300" aria-label="Focus areas">
              {focus.map((f) => (
                <li key={f} className="tech-tag">{f}</li>
              ))}
            </ul>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm animate-fade-up delay-200">
            <div className="absolute -inset-6 rounded-[2rem] opacity-40 blur-2xl" style={{ background: 'var(--gradient-primary)' }} />
            <div className="relative rounded-[1.75rem] p-[1.5px]" style={{ background: 'var(--gradient-primary)' }}>
              <div className="rounded-[1.7rem] overflow-hidden bg-card">
                <img src={profileImage} alt={profile.name} className="w-full aspect-[4/5] object-cover" />
              </div>
            </div>
            {/* Floating terminal card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-10 surface bg-background/85 backdrop-blur-xl px-4 py-3 shadow-xl shadow-black/40 mono text-xs leading-relaxed">
              <div className="text-muted-foreground">$ agent.run(<span className="text-[hsl(var(--accent-2))]">"question"</span>)</div>
              <div><span className="text-emerald-400">✓</span> retrieve → reason → act</div>
              <div><span className="text-emerald-400">✓</span> eval: <span className="text-primary">PASS</span></div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <dl className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-border bg-border animate-fade-up delay-400">
          {stats.map((s) => (
            <div key={s.label} className="bg-background/90 p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl md:text-4xl font-semibold gradient-text" style={{ fontFamily: 'Space Grotesk' }}>
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
