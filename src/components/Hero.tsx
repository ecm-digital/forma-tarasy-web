import { ArrowRight } from 'lucide-react';
import { HERO_STATS } from '../data/site';
import { trackEvent } from '../lib/firebase';

export function Hero() {
  return (
    <section id="start" className="relative min-h-[88svh] overflow-hidden bg-forest text-cream md:min-h-[92svh]">
      <img
        src="/images/hero-v30.webp"
        alt="Inspiracja i styl Formy — ogródek parterowy z tarasem i strefą kawową"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[76%_50%] md:object-[center_45%]"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="grain absolute inset-0" />

      <span className="pointer-events-none absolute right-4 bottom-4 z-10 border border-cream/25 bg-ink/45 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cream/85 uppercase backdrop-blur-sm md:right-8 md:bottom-6">
        Inspiracja i styl Formy
      </span>

      <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-end px-4 pt-28 pb-16 sm:px-5 md:min-h-[92svh] md:px-8 md:pt-36 md:pb-20">
        <p className="reveal text-[11px] font-medium tracking-[0.22em] text-brass uppercase sm:text-[12px] sm:tracking-[0.28em]">
          Ogródki parterowe, szeregowce i domy · Warszawa i powiat wołomiński
        </p>

        <h1 className="reveal reveal-delay-1 mt-4 max-w-4xl font-display text-[clamp(2.65rem,9.5vw,6.25rem)] leading-[0.94] font-medium tracking-tight text-cream drop-shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:mt-5">
          Ogródek na parterze.
          <br />
          <em className="italic">Od projektu po zieleń.</em>
        </h1>

        <div className="reveal reveal-delay-2 mt-6 max-w-2xl space-y-6 md:mt-8 md:space-y-8">
          <p className="max-w-xl text-[15px] leading-relaxed text-cream/92 md:text-lg">
            Projektujemy i budujemy tarasy (kompozyt, drewno, gres) oraz ogrody w jednej ekipie.
            Jawne pakiety od <strong className="font-medium text-cream">6 900 zł brutto</strong>,
            bezpłatna wizja lokalna i rozliczenie 50/50.
          </p>

          <div className="reveal reveal-delay-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#wycena"
              className="inline-flex items-center justify-center gap-2 bg-cream px-6 py-4 text-center text-[12px] font-medium tracking-[0.16em] text-ink uppercase transition hover:bg-sand sm:text-[13px]"
              onClick={() => trackEvent('click_cta', { place: 'hero', action: 'configurator' })}
            >
              Skonfiguruj ogródek i cenę
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/realizacja/"
              className="inline-flex items-center justify-center border border-cream/75 bg-ink/25 px-6 py-4 text-center text-[12px] font-medium tracking-[0.16em] text-cream uppercase backdrop-blur-sm transition hover:bg-cream hover:text-ink sm:text-[13px]"
              onClick={() => trackEvent('click_cta', { place: 'hero', action: 'case_lomianki' })}
            >
              Zobacz realizację w Łomiankach
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsStrip() {
  return (
    <section aria-label="Kluczowe zasady Formy" className="border-b border-line bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line md:grid-cols-4">
        {HERO_STATS.map((item) => (
          <div key={item.label} className="bg-cream px-4 py-5 sm:px-6 sm:py-6 md:px-8 md:py-7">
            <p className="font-display text-2xl tracking-tight text-forest sm:text-3xl md:text-4xl">
              {item.value}
            </p>
            <p className="mt-1 text-[10px] leading-snug tracking-[0.12em] text-ink/60 uppercase sm:text-[11px] sm:tracking-[0.14em]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
