import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, ArrowRight, MapPin, X } from 'lucide-react';
import {
  BEFORE_AFTER_LOMIANKI,
  INSPIRATION_CARDS,
  LOCAL_AREAS,
  LOMIANKI_PROJECT,
  SEROCK_PROJECT,
  type ProjectItem,
} from '../data/site';
import { trackEvent } from '../lib/firebase';
import { Reveal } from './Reveal';

function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
    setPosition(Math.round(pct));
  };

  return (
    <div className="mt-16 border border-line bg-sand/40 p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-sage uppercase">
            Przed i po z liczbami · suwak porównawczy
          </p>
          <h3 className="mt-2 font-display text-3xl leading-tight md:text-4xl">
            Od podbudowy do gotowego tarasu 90 m².
          </h3>
        </div>
        <p className="text-xs tracking-[0.12em] text-ink/60 uppercase">
          {BEFORE_AFTER_LOMIANKI.caption}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div
            ref={containerRef}
            data-testid="before-after-container"
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden border border-line bg-ink"
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
          >
            {/* After image (base) */}
            <img
              src={BEFORE_AFTER_LOMIANKI.afterSrc}
              alt={BEFORE_AFTER_LOMIANKI.afterLabel}
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Before image (clipped on the left up to position%) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={BEFORE_AFTER_LOMIANKI.beforeSrc}
                alt={BEFORE_AFTER_LOMIANKI.beforeLabel}
                loading="lazy"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* Badges */}
            <span className="pointer-events-none absolute top-3 left-3 bg-ink/80 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cream uppercase backdrop-blur-sm">
              W trakcie prac
            </span>
            <span className="pointer-events-none absolute top-3 right-3 bg-forest/90 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cream uppercase backdrop-blur-sm">
              Gotowy taras
            </span>

            {/* Divider line + handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-cream shadow-[0_0_12px_rgba(0,0,0,0.6)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cream bg-forest text-brass shadow-lg">
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <label htmlFor="before-after-range" className="text-xs text-ink/60">
              Przesuń suwak:
            </label>
            <input
              id="before-after-range"
              data-testid="before-after-range"
              type="range"
              min={5}
              max={95}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Porównanie przed i po — realizacja Łomianki"
              className="h-1.5 flex-1 cursor-pointer accent-forest"
            />
            <span className="w-10 text-right text-xs font-medium text-forest">{position}%</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <dl className="grid grid-cols-2 gap-px bg-line border border-line">
            {BEFORE_AFTER_LOMIANKI.metrics.map((m) => (
              <div key={m.label} className="bg-cream p-4">
                <dt className="text-[10px] tracking-[0.14em] text-ink/55 uppercase">{m.label}</dt>
                <dd className="mt-1.5 font-display text-2xl text-forest">{m.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm leading-relaxed text-ink/70">
            Pokazujemy również etap podbudowy i spadków, bo trwałość tarasu zależy od tego, czego
            nie widać po ułożeniu płyt.
          </p>
          <a
            href="/realizacja/"
            className="inline-flex w-fit items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition hover:bg-ink"
            onClick={() => trackEvent('click_case_study', { place: 'before_after', id: 'lomianki' })}
          >
            Zobacz pełne case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const gallery = modalProject?.gallery?.length
    ? modalProject.gallery
    : modalProject
      ? [modalProject.image]
      : [];

  useEffect(() => {
    if (!modalProject) return;
    setSlideIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null);
      if (e.key === 'ArrowRight') {
        setSlideIndex((idx) => (idx + 1) % Math.max(gallery.length, 1));
      }
      if (e.key === 'ArrowLeft') {
        setSlideIndex((idx) => (idx - 1 + gallery.length) % Math.max(gallery.length, 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalProject, gallery.length]);

  return (
    <section id="realizacje" className="scroll-mt-24 border-t border-line bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] tracking-[0.28em] text-sage uppercase">
                Realizacje z liczbami
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                Prawdziwe prace w okolicach Warszawy.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70 md:text-base">
              Zamiast anonimowych galerii bez cen pokazujemy konkretny metraż, zakres i budżet —
              od dużego tarasu 90 m² w Łomiankach po 3-dniową rewitalizację w Serocku.
            </p>
          </div>
        </Reveal>

        {/* Featured Łomianki Editorial Bento 60/40 — zero empty holes */}
        <Reveal>
          <article className="mt-14 border border-line bg-sand/30 p-4 sm:p-6">
            <a
              href={LOMIANKI_PROJECT.externalHref}
              className="group block"
              onClick={() => trackEvent('click_case_study', { place: 'bento', id: 'lomianki' })}
            >
              <div className="grid gap-3 md:grid-cols-12">
                <div className="relative overflow-hidden md:col-span-7">
                  <span className="absolute top-3 left-3 z-10 bg-forest px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-cream uppercase sm:text-[11px]">
                    {LOMIANKI_PROJECT.packageBadge}
                  </span>
                  <img
                    src={LOMIANKI_PROJECT.gallery[0]}
                    alt="Taras 90 m² z płyt gresowych w Łomiankach — widok całości"
                    loading="lazy"
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.02] sm:h-80 md:h-[440px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 md:col-span-5 md:grid-cols-1">
                  <div className="overflow-hidden">
                    <img
                      src={LOMIANKI_PROJECT.gallery[1]}
                      alt="Taras 90 m² Łomianki — linia płyt gresowych i alejka"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 group-hover:scale-[1.03] md:h-[214px]"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <img
                      src={LOMIANKI_PROJECT.gallery[2]}
                      alt="Taras Łomianki — detal donicy i obrzeży"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 group-hover:scale-[1.03] md:h-[214px]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-line pt-5 md:flex-row md:items-end">
                <div>
                  <h3 className="font-display text-3xl text-ink md:text-4xl">
                    {LOMIANKI_PROJECT.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink/65">
                    {LOMIANKI_PROJECT.area} · {LOMIANKI_PROJECT.budgetShort} ·{' '}
                    {LOMIANKI_PROJECT.place}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-forest uppercase underline underline-offset-4 group-hover:text-ink">
                  {LOMIANKI_PROJECT.externalCta}
                </span>
              </div>
            </a>
          </article>
        </Reveal>

        {/* Interactive Before / After Slider */}
        <Reveal>
          <BeforeAfterSlider />
        </Reveal>

        {/* Serock 300 m² Realization */}
        <Reveal>
          <article className="mt-12 grid overflow-hidden border border-line bg-sand/30 md:grid-cols-12">
            <button
              type="button"
              onClick={() => setModalProject(SEROCK_PROJECT)}
              className="group relative overflow-hidden text-left md:col-span-6"
            >
              <span className="absolute top-3 left-3 z-10 bg-forest px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-cream uppercase sm:text-[11px]">
                {SEROCK_PROJECT.packageBadge}
              </span>
              <img
                src={SEROCK_PROJECT.image}
                alt={SEROCK_PROJECT.title}
                loading="lazy"
                className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.03] md:h-full md:min-h-[340px]"
              />
            </button>
            <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-sage uppercase">
                  {SEROCK_PROJECT.place} · {SEROCK_PROJECT.timeline}
                </p>
                <h3 className="mt-2 font-display text-3xl text-ink md:text-4xl">
                  {SEROCK_PROJECT.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {SEROCK_PROJECT.solution}
                </p>
                <p className="mt-4 border-l-2 border-brass pl-3 text-sm font-medium text-forest">
                  {SEROCK_PROJECT.budgetNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(SEROCK_PROJECT)}
                className="mt-6 inline-flex w-fit items-center gap-2 border border-ink px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-ink uppercase transition hover:bg-ink hover:text-cream"
              >
                Otwórz galerię ({SEROCK_PROJECT.gallery.length} zdjęć)
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </Reveal>

        {/* Inspiracje i styl Formy (honestly labeled for 20-40 m² ground-floor gardens) */}
        <Reveal>
          <div className="mt-20 border-t border-line pt-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[12px] tracking-[0.26em] text-sage uppercase">
                  Inspiracje i styl Formy
                </p>
                <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  Jak może wyglądać ogródek 20–40 m² na parterze.
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-ink/60">
                Wizualizacje poglądowe pokazujące kierunek estetyczny i układ stref dla pakietów
                Start, Komfort i Premium (nie są to zdjęcia zrealizowanych budów).
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {INSPIRATION_CARDS.map((card) => (
                <figure key={card.id} className="overflow-hidden border border-line bg-sand/30">
                  <div className="relative h-56 overflow-hidden">
                    <span className="absolute top-3 left-3 z-10 bg-ink/80 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cream uppercase backdrop-blur-sm">
                      Inspiracja i styl Formy
                    </span>
                    <img
                      src={card.image}
                      alt={`${card.title} — inspiracja i styl Formy`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
                      {card.tierMatch}
                    </p>
                    <h4 className="mt-1.5 font-display text-2xl text-ink">{card.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-ink/65">{card.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Modal gallery for Serock */}
      {modalProject ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/75 p-0 sm:p-4 md:items-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setModalProject(null)}
        >
          <article
            className="max-h-[92svh] w-full max-w-4xl overflow-y-auto bg-cream pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={gallery[slideIndex] ?? modalProject.image}
                alt={`${modalProject.title} — zdjęcie ${slideIndex + 1} z ${gallery.length}`}
                className="h-64 w-full object-cover sm:h-96"
              />
              <button
                type="button"
                aria-label="Zamknij galerię"
                onClick={() => setModalProject(null)}
                className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center bg-cream/95 text-ink hover:bg-cream"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              {gallery.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Poprzednie zdjęcie"
                    className="absolute top-1/2 left-3 -translate-y-1/2 bg-cream/95 px-3 py-2 text-sm text-ink"
                    onClick={() =>
                      setSlideIndex((idx) => (idx - 1 + gallery.length) % gallery.length)
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Następne zdjęcie"
                    className="absolute top-1/2 right-3 -translate-y-1/2 bg-cream/95 px-3 py-2 text-sm text-ink"
                    onClick={() => setSlideIndex((idx) => (idx + 1) % gallery.length)}
                  >
                    →
                  </button>
                  <p className="absolute right-3 bottom-3 bg-ink/80 px-2.5 py-1 text-xs text-cream">
                    {slideIndex + 1} / {gallery.length}
                  </p>
                </>
              ) : null}
            </div>

            <div className="p-6 md:p-8">
              <h3 id="project-modal-title" className="font-display text-3xl text-ink">
                {modalProject.title}
              </h3>
              <p className="mt-2 text-sm text-forest">{modalProject.budgetNote}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">{modalProject.description}</p>
              <ul className="mt-5 grid gap-2 text-sm text-ink/80 sm:grid-cols-2">
                {modalProject.results.map((r) => (
                  <li key={r} className="flex gap-2">
                    <span className="mt-2 h-px w-3 shrink-0 bg-brass" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      ) : null}
    </section>
  );
}

interface LocalAreasProps {
  onSelectLocation: (location: string) => void;
}

export function LocalAreas({ onSelectLocation }: LocalAreasProps) {
  return (
    <section
      id="obszar"
      aria-label="Obszar działania — Warszawa i powiat wołomiński"
      className="scroll-mt-24 border-t border-line bg-sand/45"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.28em] text-sage uppercase">Gdzie działamy</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Bezpłatna wizja lokalna w Warszawie i powiecie wołomińskim.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LOCAL_AREAS.map((area) => (
              <article
                key={area.id}
                className="flex flex-col justify-between border border-line bg-cream p-6"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-forest uppercase">
                    <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                    {area.region}
                  </p>
                  <p className="mt-2 font-display text-2xl leading-snug text-ink">{area.cities}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{area.lead}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectLocation(area.prefillLocation)}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-medium tracking-[0.15em] text-forest uppercase underline underline-offset-4 hover:text-ink"
                >
                  Umów wizję w tym rejonie →
                </button>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
