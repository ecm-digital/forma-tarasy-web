import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import {
  BRAND,
  FAQS,
  GOOGLE_REVIEWS_CONFIG,
  PRICING_TIERS,
  PROCESS_STEPS,
  WHATSAPP_DEFAULT,
  WHY_FORMA_ROWS,
  type PricingTier,
} from '../data/site';
import { trackEvent } from '../lib/firebase';
import { Reveal } from './Reveal';

interface PricingProps {
  onSelectPackage: (tier: PricingTier) => void;
}

export function Pricing({ onSelectPackage }: PricingProps) {
  return (
    <section id="cennik" className="scroll-mt-24 border-t border-line bg-sand/50">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] tracking-[0.28em] text-sage uppercase">
                Pakiety · Warszawa i powiat wołomiński
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                Trzy jawne pakiety — bez ukrytych kosztów.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70 md:text-base">
              Większość firm nie podaje cen na stronie. U nas od razu widzisz przedział brutto dla
              ogródka parterowego, a dokładny kosztorys dostajesz w 48 h po bezpłatnej wizji.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between border p-7 transition md:p-8 ${
                tier.hot
                  ? 'border-brass/50 bg-forest text-cream shadow-[0_20px_50px_rgba(26,33,28,0.14)] ring-1 ring-brass/30'
                  : 'border-line bg-cream text-ink'
              }`}
            >
              <div>
                <div className="flex min-h-[24px] items-center justify-between gap-2">
                  {tier.badge ? (
                    <span className="text-[11px] font-medium tracking-[0.18em] text-brass uppercase">
                      {tier.badge}
                    </span>
                  ) : (
                    <span className="text-[11px] tracking-[0.18em] text-sage uppercase">
                      Pakiet Formy
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-3xl md:text-4xl">{tier.name}</h3>

                <div className="mt-4 border-y border-current/12 py-4">
                  <p className="font-display text-4xl leading-none tracking-tight md:text-[2.75rem]">
                    {tier.priceMain}
                  </p>
                  <p
                    className={`mt-1.5 text-[11px] tracking-[0.14em] uppercase ${
                      tier.hot ? 'text-brass' : 'text-sage'
                    }`}
                  >
                    {tier.priceSub}
                  </p>
                </div>

                <p
                  className={`mt-4 text-xs font-medium tracking-[0.08em] uppercase ${
                    tier.hot ? 'text-cream/85' : 'text-forest'
                  }`}
                >
                  {tier.meta}
                </p>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    tier.hot ? 'text-cream/75' : 'text-ink/70'
                  }`}
                >
                  {tier.blurb}
                </p>

                <ul
                  className={`mt-6 space-y-2.5 text-sm ${
                    tier.hot ? 'text-cream/85' : 'text-ink/80'
                  }`}
                >
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                data-testid={`select-package-${tier.id}`}
                onClick={() => {
                  trackEvent('select_package', { package: tier.id });
                  onSelectPackage(tier);
                }}
                className={`mt-8 inline-flex w-full items-center justify-center px-5 py-3.5 text-[12px] font-medium tracking-[0.16em] uppercase transition ${
                  tier.hot
                    ? 'bg-cream text-ink hover:bg-sand'
                    : 'border border-ink text-ink hover:bg-ink hover:text-cream'
                }`}
              >
                {tier.cta}
              </button>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink/55">
          * Ceny orientacyjne brutto dla ogródków przy mieszkaniach na parterze i szeregowcach
          (Warszawa i powiat wołomiński). Większe tarasy i ogrody wyceniamy indywidualnie. Tel.{' '}
          <a href={BRAND.phoneHref} className="underline hover:text-ink">
            {BRAND.phone}
          </a>{' '}
          ·{' '}
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-ink"
          >
            WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}

export function WhyFormaComparison() {
  return (
    <section aria-label="Forma kontra osobne ekipy" className="border-t border-line bg-sand/40">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.28em] text-sage uppercase">
              Dlaczego jedna ekipa
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Forma vs szukanie osobnych wykonawców.
            </h2>
          </div>

          <div className="mt-10 overflow-hidden border border-line bg-cream">
            <div className="hidden grid-cols-12 border-b border-line bg-forest px-6 py-4 text-[11px] font-medium tracking-[0.2em] text-cream uppercase md:grid">
              <div className="col-span-3 text-cream/70">Obszar</div>
              <div className="col-span-5 text-brass">FORMA · Od projektu po zieleń</div>
              <div className="col-span-4 text-cream/60">Osobne ekipy / stolarka</div>
            </div>
            <div className="divide-y divide-line">
              {WHY_FORMA_ROWS.map((row) => (
                <div key={row.topic} className="grid gap-3 px-5 py-5 md:grid-cols-12 md:gap-6 md:px-6">
                  <div className="text-xs font-medium tracking-[0.14em] text-sage uppercase md:col-span-3 md:pt-0.5">
                    {row.topic}
                  </div>
                  <div className="flex items-start gap-2.5 text-sm font-medium text-ink md:col-span-5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{row.forma}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-ink/55 md:col-span-4">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-ink/35" aria-hidden="true" />
                    <span>{row.others}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="proces" className="scroll-mt-24 bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <p className="text-[12px] tracking-[0.28em] text-brass uppercase">Jak pracujemy</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
            Cztery kroki. Spokojna realizacja.
          </h2>
          <ol className="mt-14 grid gap-px bg-cream/12 md:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="bg-forest p-7 md:p-8">
                <p className="font-display text-4xl text-brass">{step.number}</p>
                <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function GoogleReviewsSlot() {
  // Celowo wyłączone, dopóki nie zbierzemy prawdziwych, zweryfikowanych opinii Google.
  if (!GOOGLE_REVIEWS_CONFIG.enabled || GOOGLE_REVIEWS_CONFIG.reviews.length === 0) {
    return null;
  }

  return (
    <section aria-label="Opinie klientów w Google" className="border-t border-line bg-sand/50">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="text-[12px] tracking-[0.28em] text-sage uppercase">Opinie Google</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {GOOGLE_REVIEWS_CONFIG.reviews.map((rev) => (
            <figure key={rev.author + rev.date} className="border border-line bg-cream p-6">
              <blockquote className="text-sm leading-relaxed text-ink/80">„{rev.text}”</blockquote>
              <figcaption className="mt-4 text-xs text-ink/55">
                {rev.author} · {rev.place}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-line bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.28em] text-sage uppercase">Pytania</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
              To, o co najczęściej pytacie przed wizją.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-start justify-between gap-6 text-left font-display text-2xl leading-snug text-ink transition hover:text-forest md:text-3xl"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center border border-line text-sage transition-transform duration-300 ${
                        isOpen ? 'rotate-45 border-forest text-forest' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="faq-panel" data-open={isOpen}>
                    <div>
                      <p className="max-w-3xl pt-4 text-sm leading-relaxed text-ink/75 md:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
