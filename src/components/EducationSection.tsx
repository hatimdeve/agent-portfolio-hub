import { GraduationCap, Languages, Sparkles } from 'lucide-react';
import { education, languages, interests } from '@/data/portfolioData';

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 md:py-32">
      <div className="container max-w-6xl">
        <div className="reveal mb-14 max-w-2xl space-y-4">
          <p className="eyebrow">05 — Background</p>
          <h2 className="section-heading">Education & languages</h2>
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
          {/* Education */}
          <div className="reveal surface p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-lg">Education</h3>
            </div>
            <ol className="divide-y divide-border">
              {education.map((edu) => (
                <li key={edu.degree} className="py-5 first:pt-0 last:pb-0 grid sm:grid-cols-[1fr_auto] gap-1 sm:gap-6">
                  <div>
                    <p className="font-medium">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {edu.school} · {edu.location}
                    </p>
                  </div>
                  <span className="mono text-xs text-muted-foreground sm:pt-1">{edu.year}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-5">
            {/* Languages */}
            <div className="reveal surface p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Languages className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-lg">Languages</h3>
              </div>
              <ul className="space-y-4">
                {languages.map((l) => (
                  <li key={l.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{l.name}</span>
                      <span className="mono text-xs text-muted-foreground">{l.level}</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${l.percentage}%`, background: 'var(--gradient-primary)' }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interests */}
            <div className="reveal surface p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-lg">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((i) => (
                  <span key={i} className="tech-tag">{i}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
