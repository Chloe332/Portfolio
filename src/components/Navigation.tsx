import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Work', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Volunteer', href: '#volunteering' },
  { name: 'Contact', href: '#contact' },
];

const NAV_HEIGHT = 56; // matches h-14

// `overDark`: for the full-screen night hero. The bar stays hidden until the visitor starts
// scrolling, then shows light text until that hero has faded.
export function Navigation({ overDark = false }: { overDark?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hidden = overDark && isAtTop && !isMobileMenuOpen;
  const light = overDark && !isScrolled && !isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 24);
      setIsScrolled(window.scrollY > (overDark ? window.innerHeight * 0.45 : 24));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [overDark]);

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const element = document.getElementById(href.replace('#', ''));
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[color,background-color,border-color,opacity,translate] duration-500 focus-within:opacity-100 focus-within:translate-y-0 focus-within:pointer-events-auto ${
        hidden ? 'opacity-0 -translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'
      } ${
        isScrolled || isMobileMenuOpen
          ? 'bg-paper border-b border-rule'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:pl-16">
        <div className="flex justify-between items-center h-14">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className={`font-serif text-xl tracking-tight ${light ? 'text-white' : 'text-ink'}`}
          >
            Chloe Hallaert
          </a>

          <ul className="hidden lg:flex gap-6 font-mono text-[0.72rem] uppercase tracking-[0.08em]">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`transition-colors ${light ? 'text-white/90 hover:text-white' : 'text-ink-soft hover:text-signal'}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={`lg:hidden p-2 -mr-2 ${light ? 'text-white' : 'text-ink'}`}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <ul className="lg:hidden border-t border-rule bg-paper px-5 py-3 font-mono text-sm uppercase tracking-[0.08em]">
          {navItems.map((item, i) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="flex gap-4 py-2.5 text-ink-soft hover:text-signal"
              >
                <span className="text-signal">{String(i + 1).padStart(2, '0')}</span>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
