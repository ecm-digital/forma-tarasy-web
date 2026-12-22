import { useEffect, useState } from 'react';
import { BRAND, NAV_LINKS, WHATSAPP_DEFAULT } from '../data/site';
import { trackEvent } from '../lib/firebase';

export function SeasonBanner() {
  return (
    <aside
      aria-label="Informacja o sezonie i terminach"
      className="border-b border-cream/15 bg-forest px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.09em] text-cream uppercase sm:px-6 sm:text-[12px]"
    >
      <div className="mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-brass" />
        <span className="md:hidden">Projekt zimą · realizacja wiosna 2027</span>
        <span className="hidden md:inline">
          Zima to idealny czas na projekt · Start realizacji: wiosna 2027 (Warszawa i powiat wołomiński)
        </span>
        <a
          href="#wycena"
          className="ml-1 inline-flex items-center gap-1 font-semibold text-brass underline decoration-brass underline-offset-4 transition hover:text-cream"
          onClick={() => trackEvent('click_season_banner', { season: 'winter_2027' })}
        >
          Konfigurator &rarr;
        </a>
      </div>
    </aside>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <SeasonBanner />
      <header
        className={`sticky top-0 z-40 -mb-14 transition-colors duration-300 md:-mb-20 ${
          scrolled || menuOpen
            ? 'nav-blur border-b border-line/70'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
          <a
            href="#start"
            className="relative z-10 text-sm font-medium tracking-[0.28em]"
          >
            <span className={scrolled || menuOpen ? 'text-ink' : 'text-cream'}>
              {BRAND.name}
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Główna nawigacja">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[12px] font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-70 ${
                  scrolled ? 'text-ink' : 'text-cream drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className={`border px-4 py-2 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                scrolled
                  ? 'border-forest bg-forest text-cream hover:bg-ink hover:border-ink'
                  : 'border-cream/80 bg-ink/25 text-cream backdrop-blur-sm hover:bg-cream hover:text-ink'
              }`}
              onClick={() => trackEvent('click_cta', { place: 'header', action: 'visit' })}
            >
              Umów wizję
            </a>
          </nav>

          <button
            type="button"
            className={`relative z-10 flex h-11 w-11 items-center justify-center lg:hidden ${
              scrolled || menuOpen ? 'text-ink' : 'text-cream'
            }`}
            aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="flex w-6 flex-col gap-1.5">
              <span
                className={`block h-px w-full bg-current transition-transform ${
                  menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-transform ${
                  menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>

        {menuOpen ? (
          <div className="fixed inset-0 top-[96px] z-30 flex flex-col justify-between bg-cream px-6 py-8 lg:hidden">
            <nav className="flex flex-col gap-5" aria-label="Menu mobilne">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={() => setMenuOpen(false)}
                className="font-display text-3xl text-forest"
              >
                Bezpłatna wizja i kontakt
              </a>
            </nav>
            <div className="border-t border-line pt-6 text-sm text-ink/70">
              <p className="font-medium text-ink">{BRAND.phone}</p>
              <p className="mt-1">{BRAND.email}</p>
              <div className="mt-4 flex gap-3">
                <a
                  href={BRAND.phoneHref}
                  className="flex-1 bg-ink py-3 text-center text-xs tracking-[0.16em] text-cream uppercase"
                >
                  Zadzwoń
                </a>
                <a
                  href={WHATSAPP_DEFAULT}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-[#1f5c3a] py-3 text-center text-xs tracking-[0.16em] text-cream uppercase"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
