import { useState } from 'react';
import { Github, Linkedin, Mail, ArrowUp, Copy, Check, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolioData';

export const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container max-w-6xl">
        <div className="reveal relative overflow-hidden rounded-3xl border border-border p-8 md:p-16 text-center">
          <div className="absolute inset-0 bg-grid opacity-70 pointer-events-none" />
          <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
          <div className="relative space-y-6 max-w-2xl mx-auto">
            <p className="eyebrow justify-center">06 — Contact</p>
            <h2 className="text-4xl md:text-6xl font-semibold leading-[1.05]">
              Have an AI or automation <span className="gradient-text">idea?</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              I’m open to freelance missions and interesting AI engineering roles. Let’s talk about what you want to automate.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
                style={{ background: 'var(--gradient-primary)' }}
              >
                <Mail className="w-4 h-4" /> Email me
              </a>
              <button
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-5 py-3 text-sm mono hover:border-primary/50 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : profile.email}
              </button>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-5 py-3 text-sm hover:border-primary/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
      <div className="flex items-center gap-2">
        <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
          <Mail className="w-4 h-4" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
          <Linkedin className="w-4 h-4" />
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
          <Github className="w-4 h-4" />
        </a>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="icon-btn" aria-label="Back to top">
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  </footer>
);
