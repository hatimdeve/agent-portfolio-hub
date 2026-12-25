import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight, Images } from 'lucide-react';
import { projects, sideProjects, type Project } from '@/data/portfolioData';

export const ProjectsSection = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);

  const open = (p: Project) => {
    setSelected(p);
    setIndex(0);
  };
  const close = useCallback(() => setSelected(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      if (!selected) return;
      const n = selected.images.length;
      setIndex((i) => (i + dir + n) % n);
    },
    [selected],
  );

  // Lock scroll + keyboard navigation while the modal is open
  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, close, step]);

  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container max-w-6xl">
        <div className="reveal mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow">02 — Projects</p>
            <h2 className="section-heading">Selected projects</h2>
            <p className="section-subheading">
              Agentic platforms, automations and ML systems built for clients, internships and my own research.
            </p>
          </div>
          <p className="mono text-xs text-muted-foreground">Click a card to open the gallery</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Featured project spans two columns */}
          <ProjectCard project={featured} onOpen={open} featured />
          {rest.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={open} />
          ))}
        </div>

        {/* Text-only projects */}
        <div className="mt-5 grid md:grid-cols-2 gap-5">
          {sideProjects.map((p) => (
            <div key={p.title} className="reveal surface surface-hover p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <span className="mono text-xs text-muted-foreground">{p.year}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6 animate-fade-in" role="dialog" aria-modal="true" aria-label={selected.title} onClick={close}>
          <div className="absolute inset-0 bg-background/85 backdrop-blur-xl" />
          <div
            className="relative w-full max-w-6xl max-h-[94vh] surface bg-card overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={close} className="absolute top-3 right-3 z-10 icon-btn bg-background/70 backdrop-blur" aria-label="Close">
              <X className="w-5 h-5" />
            </button>

            <div className="relative md:w-2/3 h-[45vh] md:h-[80vh] bg-black flex items-center justify-center">
              <img src={selected.images[index]} alt={`${selected.title} — screenshot ${index + 1}`} className="max-w-full max-h-full object-contain" />
              {selected.images.length > 1 && (
                <>
                  <button onClick={() => step(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 icon-btn bg-black/60 border-white/10 text-white" aria-label="Previous image">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={() => step(1)} className="absolute right-3 top-1/2 -translate-y-1/2 icon-btn bg-black/60 border-white/10 text-white" aria-label="Next image">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selected.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIndex(i)}
                        aria-label={`Image ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="md:w-1/3 p-6 md:p-8 space-y-5 overflow-y-auto">
              <div className="flex items-center gap-3">
                <span className="eyebrow">{selected.category}</span>
                <span className="mono text-xs text-muted-foreground">{selected.year}</span>
              </div>
              <h3 className="text-2xl font-semibold pr-10">{selected.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{selected.description}</p>
              <div className="space-y-3">
                <h4 className="mono text-xs uppercase tracking-widest text-muted-foreground">Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const ProjectCard = ({ project, onOpen, featured = false }: { project: Project; onOpen: (p: Project) => void; featured?: boolean }) => (
  <button
    onClick={() => onOpen(project)}
    className={`reveal group text-left surface surface-hover overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 ${
      featured ? 'md:col-span-2 lg:row-span-2' : ''
    }`}
  >
    <div className={`relative overflow-hidden bg-black/40 ${featured ? 'aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[280px]' : 'aspect-[16/10]'}`}>
      <img
        src={project.images[0]}
        alt={project.title}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
      <span className="absolute top-3 left-3 rounded-md bg-background/80 backdrop-blur px-2.5 py-1 mono text-[11px] text-foreground">
        {project.category}
      </span>
      {project.images.length > 1 && (
        <span className="absolute top-3 right-3 rounded-md bg-background/80 backdrop-blur px-2 py-1 mono text-[11px] text-muted-foreground inline-flex items-center gap-1">
          <Images className="w-3 h-3" /> {project.images.length}
        </span>
      )}
    </div>
    <div className={`p-5 md:p-6 flex flex-col gap-3 ${featured ? '' : 'flex-1'}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className={`font-semibold leading-snug ${featured ? 'text-xl md:text-2xl' : 'text-lg'}`}>{project.title}</h3>
        <ArrowUpRight className="w-5 h-5 flex-none text-muted-foreground transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
      {featured && <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{project.description}</p>}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
        {project.tags.slice(0, featured ? 8 : 3).map((t) => (
          <span key={t} className="tech-tag">{t}</span>
        ))}
        {!featured && project.tags.length > 3 && <span className="tech-tag">+{project.tags.length - 3}</span>}
      </div>
    </div>
  </button>
);
