import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { useActiveSection } from '@/hooks/use-reveal';

const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'education', label: 'Education' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
          isScrolled || isOpen
            ? 'bg-background/75 backdrop-blur-xl border-border shadow-lg shadow-black/20'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="flex items-center justify-between h-14 px-4">
          <a href="#top" className="flex items-center gap-2.5 group" aria-label="Back to top">
            <span className="w-8 h-8 rounded-lg grid place-items-center text-sm font-bold text-primary-foreground" style={{ background: 'var(--gradient-primary)' }}>
              HD
            </span>
            <span className="font-semibold tracking-tight hidden sm:block" style={{ fontFamily: 'Space Grotesk' }}>
              {profile.name}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  active === link.id ? 'text-foreground bg-secondary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-foreground text-background px-3.5 py-1.5 text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Let’s talk <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border px-4 py-3 flex flex-col animate-fade-in">
            {[...navLinks, { id: 'contact', label: 'Contact' }].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="py-2.5 text-muted-foreground hover:text-foreground"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
