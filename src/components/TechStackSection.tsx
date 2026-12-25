import { Brain, Database, Workflow, Cloud, LineChart, Code, Cpu } from 'lucide-react';
import { techStack } from '@/data/portfolioData';

const iconMap = { Brain, Database, Workflow, Cloud, LineChart, Code, Cpu };

export const TechStackSection = () => {
  return (
    <section id="stack" className="py-24 md:py-32">
      <div className="container max-w-6xl">
        <div className="reveal mb-14 max-w-2xl space-y-4">
          <p className="eyebrow">04 — Stack</p>
          <h2 className="section-heading">Tools of the trade</h2>
          <p className="section-subheading">The frameworks, platforms and data tools I use to take AI from notebook to production.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">
          {techStack.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            // 7 cards: first 3 → 2 cols each, then 4 → mixed widths for a balanced bento
            const span = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-2'][i] ?? 'lg:col-span-2';
            return (
              <div key={cat.title} className={`reveal surface surface-hover p-6 ${span} ${i === techStack.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-9 h-9 rounded-lg grid place-items-center bg-primary/15 border border-primary/20">
                    <Icon className="w-4 h-4 text-primary" />
                  </span>
                  <h3 className="font-semibold">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span key={s} className="tech-tag">{s}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
