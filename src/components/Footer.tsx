import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative w-full bg-[#0A0A0A] pt-10 pb-12">
      <div className="editorial-divider mb-12 w-full" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Branding */}
          <div className="space-y-2">
            <p className="font-display text-lg font-bold tracking-[0.28em] text-[#F5F5F7]">
              {PORTFOLIO_CONFIG.brand.name}
            </p>
            <p className="text-xs tracking-[0.16em] text-[#8E8E98]">
              {PORTFOLIO_CONFIG.brand.tagline}
            </p>
          </div>

          {/* Complete Footer Navigation Links (Home, About, Projects, Skills, Journey, Contact) */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6"
          >
            {PORTFOLIO_CONFIG.footerNavigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-xs font-medium tracking-[0.16em] whitespace-nowrap text-[#8E8E98] uppercase transition-colors hover:text-[#F5F5F7]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex min-h-[44px] items-center gap-3 self-start rounded-full border border-white/12 bg-[#111114] pr-2 pl-4 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-[#C8C8D2] transition-colors duration-200 hover:border-[#007BA7] hover:text-white md:self-auto"
          >
            <span>Top</span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#007BA7] to-[#FF2D95] text-white transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-[#8E8E98] sm:flex-row sm:items-center">
          <p>
            © {PORTFOLIO_CONFIG.brand.copyrightYear}{' '}
            {PORTFOLIO_CONFIG.brand.copyrightHolder}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {PORTFOLIO_CONFIG.contact.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-[#F5F5F7]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
