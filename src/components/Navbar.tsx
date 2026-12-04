import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.08] bg-[#0A0A0A]/88">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-8 px-5 sm:h-[72px] sm:px-8 lg:px-12">
          {/* Zone 1: Menu icon + SOMIR wordmark */}
          <div className="flex shrink-0 items-center gap-3.5">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="somir-nav-drawer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#111114] text-[#F5F5F7] transition-colors duration-200 hover:border-[#007BA7] hover:text-[#007BA7]"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="font-display text-base font-bold tracking-[0.28em] whitespace-nowrap text-[#F5F5F7] transition-colors duration-200 hover:text-white sm:text-lg"
            >
              {PORTFOLIO_CONFIG.brand.name}
            </a>
          </div>

          {/* Zone 2: Clean single-line desktop navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-xs font-medium tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F5F7]'
                      : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#007BA7] to-[#FF2D95] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Circular interaction icon action */}
          <div className="flex shrink-0 items-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              aria-label="Jump to Contact section"
              className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#007BA7]/60 bg-[#111114] text-[#F5F5F7] transition-all duration-200 hover:border-[#FF2D95] hover:shadow-[0_0_22px_rgba(255,45,149,0.35)]"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Responsive Full-Height Slide-Over Navigation Drawer */}
      <div
        id="somir-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/75"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute top-0 bottom-0 left-0 flex w-full max-w-sm flex-col justify-between border-r border-white/10 bg-[#0A0A0A] px-7 pt-24 pb-10 transition-transform duration-300 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="space-y-8">
            <p className="text-xs font-medium tracking-[0.22em] text-[#8E8E98]">
              Directory
            </p>
            <nav aria-label="Mobile and index navigation" className="flex flex-col gap-2">
              {[
                { label: 'HOME', href: '#home', index: '01' },
                { label: 'SHOWCASE', href: '#experience', index: '02' },
                { label: 'ABOUT', href: '#about', index: '03' },
                { label: 'PROGRESS', href: '#progress', index: '04' },
                { label: 'PROJECTS', href: '#projects', index: '05' },
                { label: 'SKILLS', href: '#skills', index: '06' },
                { label: 'JOURNEY', href: '#journey', index: '07' },
                { label: 'PHILOSOPHY', href: '#philosophy', index: '08' },
                { label: 'CONTACT', href: '#contact', index: '09' },
              ].map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    tabIndex={drawerOpen ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`flex min-h-[48px] items-center justify-between border-b border-white/[0.06] py-3 transition-colors ${
                      isActive
                        ? 'text-[#F5F5F7]'
                        : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span className="font-display text-lg tracking-[0.14em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#007BA7]">
                      {item.index}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-white/[0.08] pt-6">
            <p className="text-xs text-[#8E8E98]">Direct Contact</p>
            <a
              href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
              tabIndex={drawerOpen ? 0 : -1}
              className="block text-sm font-medium text-[#F5F5F7] transition-colors hover:text-[#007BA7]"
            >
              {PORTFOLIO_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
