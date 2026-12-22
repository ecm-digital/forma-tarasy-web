import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Info,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_GUIDES,
  getKnowledgeGuideBySlug,
  type BlogArticle,
  type BlogCategory,
  type KnowledgeCategory,
  type KnowledgeGuide,
} from '../data/editorial';
import { BRAND, WHATSAPP_DEFAULT } from '../data/site';
import { trackEvent } from '../lib/firebase';

interface NavProps {
  onNavigate: (to: string) => void;
}

function EditorialCtaBlock({ onNavigate, source }: NavProps & { source: string }) {
  return (
    <section className="mt-14 border border-forest/20 bg-forest px-6 py-9 text-cream sm:px-10 sm:py-11">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="text-[11px] font-medium tracking-[0.22em] text-brass uppercase">
            Kolejny krok · {BRAND.city}
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-medium sm:text-4xl">
            Sprawdź orientacyjny budżet lub umów bezpłatną wizję lokalną
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
            Pakiety Start (6 900–7 500 zł), Komfort (ok. 10 tys. zł) i Premium (ok. 15 tys. zł)
            brutto. Rozliczenie 50/50 i konkretna wycena w 48 h.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href="/#wycena"
            onClick={(e) => {
              e.preventDefault();
              trackEvent('click_cta', { place: source, action: 'configurator' });
              onNavigate('/#wycena');
            }}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-cream px-6 py-3 text-xs font-medium tracking-[0.16em] text-ink uppercase transition hover:bg-sand"
          >
            Przejdź do konfiguratora
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/#kontakt"
            onClick={(e) => {
              e.preventDefault();
              trackEvent('click_cta', { place: source, action: 'visit' });
              onNavigate('/#kontakt');
            }}
            className="inline-flex min-h-12 items-center justify-center gap-2 border border-cream/50 px-6 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition hover:bg-cream/10"
          >
            Bezpłatna wizja lokalna
          </a>
        </div>
      </div>
    </section>
  );
}

export function EditorialTeaserStrip({ onNavigate }: NavProps) {
  const flagship = BLOG_ARTICLES[0];
  return (
    <section
      id="wiedza"
      aria-labelledby="editorial-teaser-heading"
      className="border-t border-line bg-sand/45 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-moss uppercase">
              Blog i Baza wiedzy
            </p>
            <h2
              id="editorial-teaser-heading"
              className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl"
            >
              Praktyczna wiedza przed startem sezonu 2027
            </h2>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-medium tracking-[0.16em] uppercase">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="inline-flex items-center gap-1.5 text-forest underline decoration-brass underline-offset-4 hover:text-ink"
            >
              Blog <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/baza-wiedzy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/baza-wiedzy');
              }}
              className="inline-flex items-center gap-1.5 text-forest underline decoration-brass underline-offset-4 hover:text-ink"
            >
              Baza wiedzy ({KNOWLEDGE_GUIDES.length} poradników){' '}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <a
            href={`/blog/${flagship.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${flagship.slug}`);
            }}
            className="group flex flex-col justify-between border border-line bg-cream p-6 transition hover:border-forest/40 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-moss uppercase">
                <span className="bg-forest/10 px-2.5 py-1 text-forest">{flagship.category}</span>
                <span>{flagship.readTime}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl leading-snug font-medium text-ink transition group-hover:text-forest sm:text-3xl">
                {flagship.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{flagship.excerpt}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-forest uppercase">
              Czytaj artykuł <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </a>

          <div className="flex flex-col justify-between border border-line bg-cream p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-moss uppercase">
                Najczęściej czytane w Bazie wiedzy
              </p>
              <ul className="mt-4 divide-y divide-line">
                {KNOWLEDGE_GUIDES.slice(0, 3).map((guide) => (
                  <li key={guide.slug} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={`/baza-wiedzy/${guide.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/baza-wiedzy/${guide.slug}`);
                      }}
                      className="group flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-[11px] tracking-[0.12em] text-sage uppercase">
                          {guide.category}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink transition group-hover:text-forest">
                          {guide.shortTitle}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-moss transition group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="/baza-wiedzy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/baza-wiedzy');
              }}
              className="mt-6 inline-flex items-center justify-center gap-2 border border-forest px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-forest uppercase transition hover:bg-forest hover:text-cream"
            >
              Otwórz całą Bazę wiedzy
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogIndexPage({ onNavigate }: NavProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Wszystkie' | BlogCategory>('Wszystkie');

  const filtered = useMemo(
    () =>
      selectedCategory === 'Wszystkie'
        ? BLOG_ARTICLES
        : BLOG_ARTICLES.filter((a) => a.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <div className="bg-cream pb-20">
      <section className="border-b border-line bg-sand/45 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Ścieżka nawigacji" className="text-xs text-ink/55">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-ink"
            >
              Strona główna
            </a>
            <span className="mx-2">/</span>
            <span className="text-ink">Blog</span>
          </nav>

          <p className="mt-6 text-[11px] font-medium tracking-[0.22em] text-moss uppercase">
            Blog FORMA · Trendy i praktyka
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl leading-[1.08] font-medium text-ink sm:text-5xl md:text-6xl">
            Inspiracje, trendy 2027 i konkrety o tarasach oraz małych ogrodach
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70">
            Bez katalogowych frazesów — piszemy o rozwiązaniach, które realnie działają w polskim
            klimacie, w ogródkach na parterze i przy domach w Warszawie oraz powiecie wołomińskim.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Kategorie bloga">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer border px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition ${
                    active
                      ? 'border-forest bg-forest text-cream'
                      : 'border-line bg-cream text-ink/75 hover:border-forest/50 hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
        <div className="space-y-8">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="grid overflow-hidden border border-line bg-cream lg:grid-cols-12"
            >
              <div className="relative lg:col-span-5">
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${article.slug}`);
                  }}
                  className="block h-full"
                >
                  <img
                    src={article.heroImage}
                    alt={article.heroAlt}
                    className="h-64 w-full object-cover lg:h-full"
                    loading="eager"
                  />
                </a>
                <p className="border-t border-line bg-sand/70 px-4 py-2 text-[11px] text-ink/65 lg:absolute lg:inset-x-0 lg:bottom-0 lg:border-t-0 lg:bg-ink/75 lg:text-cream/90">
                  {article.heroCaption}
                </p>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-moss uppercase">
                    <span className="bg-forest/10 px-2.5 py-1 text-forest">{article.category}</span>
                    <span>{article.publishedLabel}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl leading-snug font-medium text-ink sm:text-4xl">
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${article.slug}`);
                      }}
                      className="transition hover:text-forest"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink/75 sm:text-base">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${article.slug}`);
                    }}
                    className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition hover:bg-ink"
                  >
                    Czytaj pełny artykuł
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/baza-wiedzy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/baza-wiedzy');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-forest uppercase underline decoration-brass underline-offset-4 hover:text-ink"
                  >
                    Zobacz Bazę wiedzy ({KNOWLEDGE_GUIDES.length} poradników)
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-14 border border-line bg-sand/40 p-6 sm:p-9">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-moss uppercase">
                Baza wiedzy FORMA
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium text-ink">
                Szukasz konkretów technicznych, cen lub zasad wspólnoty?
              </h2>
            </div>
            <a
              href="/baza-wiedzy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/baza-wiedzy');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-forest uppercase underline decoration-brass underline-offset-4"
            >
              Wszystkie poradniki <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {KNOWLEDGE_GUIDES.slice(0, 3).map((guide) => (
              <a
                key={guide.slug}
                href={`/baza-wiedzy/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/baza-wiedzy/${guide.slug}`);
                }}
                className="group border border-line bg-cream p-5 transition hover:border-forest/50"
              >
                <p className="text-[11px] tracking-[0.14em] text-sage uppercase">
                  {guide.category}
                </p>
                <h3 className="mt-2 font-display text-xl leading-snug font-medium text-ink group-hover:text-forest">
                  {guide.shortTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink/65">{guide.summary}</p>
              </a>
            ))}
          </div>
        </section>

        <EditorialCtaBlock onNavigate={onNavigate} source="blog_index" />
      </div>
    </div>
  );
}

export function BlogArticlePage({
  article,
  onNavigate,
}: NavProps & { article: BlogArticle }) {
  const relatedGuides = article.relatedGuideSlugs
    .map((slug) => getKnowledgeGuideBySlug(slug))
    .filter((g): g is KnowledgeGuide => Boolean(g));

  return (
    <article className="bg-cream pb-20">
      <header className="border-b border-line bg-sand/45 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <nav aria-label="Ścieżka nawigacji" className="text-xs text-ink/55">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-ink"
            >
              Strona główna
            </a>
            <span className="mx-2">/</span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="hover:text-ink"
            >
              Blog
            </a>
            <span className="mx-2">/</span>
            <span className="text-ink">{article.category}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-moss uppercase">
            <span className="bg-forest px-2.5 py-1 text-cream">{article.category}</span>
            <span>{article.publishedLabel}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl leading-[1.08] font-medium text-ink sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
            {article.excerpt}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 pt-10 md:px-8">
        <figure className="overflow-hidden border border-line bg-sand/40">
          <img
            src={article.heroImage}
            alt={article.heroAlt}
            className="max-h-[460px] w-full object-cover"
          />
          <figcaption className="border-t border-line px-4 py-2.5 text-xs text-ink/60">
            {article.heroCaption}
          </figcaption>
        </figure>

        {/* Table of contents */}
        <nav
          aria-label="Spis treści artykułu"
          className="mt-10 border border-line bg-sand/35 p-6"
        >
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-forest uppercase">
            <Compass className="h-4 w-4 text-moss" aria-hidden="true" />
            Spis treści
          </p>
          <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {article.sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="inline-flex items-baseline gap-2 text-ink/80 transition hover:text-forest"
                >
                  <span className="font-mono text-xs text-moss">{sec.number}</span>
                  <span>{sec.heading}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#plan-warszawa"
                className="inline-flex items-baseline gap-2 font-medium text-forest hover:underline"
              >
                <span className="font-mono text-xs text-brass">&rarr;</span>
                <span>Plan dla ogródka 20–50 m² w Warszawie</span>
              </a>
            </li>
          </ol>
        </nav>

        {/* Intro */}
        <div className="mt-10 space-y-4 text-base leading-relaxed text-ink/85">
          {article.intro.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Numbered trend sections */}
        <div className="mt-12 space-y-12">
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 border-t border-line pt-8">
              <div className="flex items-baseline gap-3">
                {sec.number ? (
                  <span className="font-display text-3xl font-medium text-brass">{sec.number}</span>
                ) : null}
                <h2 className="font-display text-3xl leading-tight font-medium text-ink">
                  {sec.heading}
                </h2>
              </div>
              {sec.lead ? (
                <p className="mt-3 text-base font-medium text-forest">{sec.lead}</p>
              ) : null}
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/80 sm:text-base">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {sec.bullets ? (
                <ul className="mt-5 space-y-2.5 border-l-2 border-brass pl-5 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {sec.tip ? (
                <div className="mt-6 flex gap-3 border border-forest/20 bg-sand/50 p-4 text-sm text-ink/85">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-forest">{sec.tip.label}</p>
                    <p className="mt-1 leading-relaxed">{sec.tip.text}</p>
                  </div>
                </div>
              ) : null}
            </section>
          ))}
        </div>

        {/* Warsaw 20-50 m2 blueprint */}
        <section
          id="plan-warszawa"
          className="mt-14 scroll-mt-24 border border-forest/25 bg-sand/50 p-6 sm:p-9"
        >
          <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-forest uppercase">
            <Sparkles className="h-4 w-4 text-brass" aria-hidden="true" />
            Przełożenie na praktykę
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-medium text-ink sm:text-4xl">
            {article.warsawBlueprint.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
            {article.warsawBlueprint.intro}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {article.warsawBlueprint.items.map((item) => (
              <div key={item.zone} className="border border-line bg-cream p-5">
                <p className="text-[11px] font-medium tracking-[0.16em] text-moss uppercase">
                  {item.zone}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">{item.solution}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink/70">{item.why}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
            <p className="text-sm leading-relaxed text-ink/80">
              {article.warsawBlueprint.caseStudyNote}
            </p>
            <a
              href="/realizacja/"
              className="inline-flex shrink-0 items-center gap-2 border border-forest px-4 py-2.5 text-xs font-medium tracking-[0.15em] text-forest uppercase transition hover:bg-forest hover:text-cream"
            >
              Realizacja: Łomianki
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Sources */}
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="text-xs font-medium tracking-[0.18em] text-moss uppercase">
            Źródła i opracowania branżowe (2026/2027)
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-ink/75">
            {article.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-line underline-offset-4 hover:text-forest hover:decoration-forest"
                >
                  <span>{src.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Related guides */}
        {relatedGuides.length > 0 ? (
          <section className="mt-12 border-t border-line pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                Powiązane poradniki z Bazy wiedzy
              </h2>
              <a
                href="/baza-wiedzy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/baza-wiedzy');
                }}
                className="text-xs font-medium tracking-[0.14em] text-forest uppercase underline decoration-brass underline-offset-4"
              >
                Wszystkie
              </a>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedGuides.map((g) => (
                <a
                  key={g.slug}
                  href={`/baza-wiedzy/${g.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/baza-wiedzy/${g.slug}`);
                  }}
                  className="group border border-line bg-sand/30 p-5 transition hover:border-forest/50 hover:bg-cream"
                >
                  <p className="text-[11px] tracking-[0.12em] text-sage uppercase">{g.category}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug font-medium text-ink group-hover:text-forest">
                    {g.shortTitle}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-forest">
                    Czytaj poradnik <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <EditorialCtaBlock onNavigate={onNavigate} source="blog_article_2027" />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs font-medium tracking-[0.14em] uppercase">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 text-ink/70 hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Wróć na Bloga
          </a>
          <a
            href="/baza-wiedzy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/baza-wiedzy');
            }}
            className="inline-flex items-center gap-1.5 text-forest hover:text-ink"
          >
            Przejdź do Bazy wiedzy
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function KnowledgeBaseHubPage({ onNavigate }: NavProps) {
  const [category, setCategory] = useState<'Wszystkie' | KnowledgeCategory>('Wszystkie');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_GUIDES.filter((g) => {
      const catOk = category === 'Wszystkie' || g.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.keyTakeaways.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const flagship = BLOG_ARTICLES[0];

  return (
    <div className="bg-cream pb-20">
      <section className="border-b border-line bg-sand/45 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Ścieżka nawigacji" className="text-xs text-ink/55">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-ink"
            >
              Strona główna
            </a>
            <span className="mx-2">/</span>
            <span className="text-ink">Baza wiedzy</span>
          </nav>

          <p className="mt-6 text-[11px] font-medium tracking-[0.22em] text-moss uppercase">
            Baza wiedzy FORMA · {KNOWLEDGE_GUIDES.length} praktycznych poradników
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl leading-[1.08] font-medium text-ink sm:text-5xl md:text-6xl">
            Wszystko, co warto wiedzieć przed budową tarasu i urządzeniem ogródka
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70">
            Materiały, podbudowa, podział stref na 20–40 m², formalności we wspólnocie oraz realne
            koszty na sezon 2027. Konkretne odpowiedzi bez sprzedażowego żargonu.
          </p>

          {/* Search & Category Tabs */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Szukaj np. gres 2 cm, podbudowa, wspólnota, koszt..."
                aria-label="Szukaj w Bazie wiedzy"
                className="w-full border border-line bg-cream py-3 pr-4 pl-10 text-sm text-ink placeholder:text-ink/45 focus:border-forest focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategorie Bazy wiedzy">
              {KNOWLEDGE_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`cursor-pointer border px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition ${
                      active
                        ? 'border-forest bg-forest text-cream'
                        : 'border-line bg-cream text-ink/75 hover:border-forest/50 hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
        {filtered.length === 0 ? (
          <div className="border border-line bg-sand/35 p-8 text-center">
            <p className="font-display text-2xl text-ink">
              Brak poradników pasujących do hasła „{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('Wszystkie');
              }}
              className="mt-4 cursor-pointer border border-forest px-4 py-2 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:bg-forest hover:text-cream"
            >
              Pokaż wszystkie poradniki
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((guide, index) => (
              <article
                key={guide.slug}
                className={`group flex flex-col justify-between border border-line bg-cream p-6 transition hover:border-forest/50 sm:p-8 ${
                  index === 0 && filtered.length % 2 === 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.15em] text-moss uppercase">
                    <span className="bg-sand px-2.5 py-1 text-forest">{guide.category}</span>
                    <span className="inline-flex items-center gap-1 text-ink/55">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl leading-snug font-medium text-ink transition group-hover:text-forest sm:text-3xl">
                    <a
                      href={`/baza-wiedzy/${guide.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/baza-wiedzy/${guide.slug}`);
                      }}
                    >
                      {guide.title}
                    </a>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{guide.summary}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-line/80 pt-4 text-xs leading-relaxed text-ink/75">
                    {guide.keyTakeaways.slice(0, 2).map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-moss"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href={`/baza-wiedzy/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/baza-wiedzy/${guide.slug}`);
                    }}
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-forest uppercase transition group-hover:gap-2.5"
                  >
                    Otwórz poradnik <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Featured Blog Cross-link */}
        <section className="mt-14 grid items-center gap-6 border border-line bg-sand/45 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-medium tracking-[0.2em] text-moss uppercase">
              Nowość na blogu · Trendy 2027
            </p>
            <h2 className="mt-2 font-display text-3xl leading-snug font-medium text-ink">
              {flagship.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{flagship.excerpt}</p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <a
              href={`/blog/${flagship.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${flagship.slug}`);
              }}
              className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition hover:bg-ink"
            >
              Czytaj Trendy 2027
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <EditorialCtaBlock onNavigate={onNavigate} source="knowledge_hub" />
      </div>
    </div>
  );
}

export function KnowledgeGuidePage({
  guide,
  onNavigate,
}: NavProps & { guide: KnowledgeGuide }) {
  const related = guide.relatedSlugs
    .map((s) => getKnowledgeGuideBySlug(s))
    .filter((g): g is KnowledgeGuide => Boolean(g));

  return (
    <article className="bg-cream pb-20">
      <header className="border-b border-line bg-sand/45 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <nav aria-label="Ścieżka nawigacji" className="text-xs text-ink/55">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-ink"
            >
              Strona główna
            </a>
            <span className="mx-2">/</span>
            <a
              href="/baza-wiedzy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/baza-wiedzy');
              }}
              className="hover:text-ink"
            >
              Baza wiedzy
            </a>
            <span className="mx-2">/</span>
            <span className="text-ink">{guide.category}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-moss uppercase">
            <span className="bg-forest px-2.5 py-1 text-cream">{guide.category}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl leading-[1.08] font-medium text-ink sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">{guide.summary}</p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 pt-10 md:px-8">
        {/* Key takeaways */}
        <section className="border border-line bg-sand/35 p-6">
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-forest uppercase">
            <BookOpen className="h-4 w-4 text-moss" aria-hidden="true" />
            Najważniejsze wnioski w skrócie
          </p>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/85 sm:text-[15px]">
            {guide.keyTakeaways.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {guide.disclaimer ? (
          <div
            role="note"
            className="mt-6 flex gap-3 border border-brass bg-sand/60 p-5 text-sm leading-relaxed text-ink/85"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <p>{guide.disclaimer}</p>
          </div>
        ) : null}

        {guide.image ? (
          <figure className="mt-8 overflow-hidden border border-line bg-sand/40">
            <img
              src={guide.image.src}
              alt={guide.image.alt}
              className="max-h-[420px] w-full object-cover"
            />
            <figcaption className="border-t border-line px-4 py-2.5 text-xs text-ink/60">
              {guide.image.caption}
            </figcaption>
          </figure>
        ) : null}

        {/* Optional comparison table */}
        {guide.comparisonTable ? (
          <section className="mt-10">
            <h2 className="font-display text-3xl font-medium text-ink">
              {guide.comparisonTable.caption}
            </h2>
            <div className="mt-4 overflow-x-auto border border-line bg-cream">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-forest text-cream">
                    {guide.comparisonTable.headers.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-4 py-3.5 text-xs font-medium tracking-[0.12em] uppercase"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {guide.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-sand/30' : 'bg-cream'}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3.5 align-top leading-relaxed ${
                            cIdx === 0 ? 'font-medium text-forest' : 'text-ink/80'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {/* Main sections */}
        <div className="mt-10 space-y-10">
          {guide.sections.map((sec, idx) => (
            <section key={idx} className="border-t border-line pt-7 first:border-t-0 first:pt-0">
              <h2 className="font-display text-3xl leading-tight font-medium text-ink">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-ink/80 sm:text-base">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
              {sec.bullets ? (
                <ul className="mt-4 space-y-2.5 border-l-2 border-brass pl-5 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {sec.callout ? (
                <div
                  className={`mt-5 flex gap-3 border p-4 text-sm leading-relaxed ${
                    sec.callout.tone === 'warning'
                      ? 'border-brass bg-sand/65 text-ink/90'
                      : 'border-forest/20 bg-sand/40 text-ink/85'
                  }`}
                >
                  {sec.callout.tone === 'warning' ? (
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lightbulb
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="font-medium text-forest">{sec.callout.title}</p>
                    <p className="mt-1">{sec.callout.text}</p>
                  </div>
                </div>
              ) : null}
            </section>
          ))}
        </div>

        {/* Practical checklist */}
        {guide.checklist ? (
          <section className="mt-12 border border-forest/25 bg-sand/45 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              {guide.checklist.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85 sm:text-[15px]">
              {guide.checklist.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Quick WhatsApp / Case study helper */}
        <div className="mt-10 flex flex-col justify-between gap-4 border border-line bg-cream p-5 sm:flex-row sm:items-center">
          <div className="text-sm text-ink/75">
            Masz konkretny przypadek w swoim ogródku? Wyślij 2 zdjęcia na WhatsApp ({BRAND.phone}) —
            powiemy wprost, co ma sens.
          </div>
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center bg-[#1f5c3a] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-cream uppercase transition hover:bg-forest"
          >
            Napisz na WhatsApp
          </a>
        </div>

        {/* Related guides */}
        {related.length > 0 ? (
          <section className="mt-12 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Czytaj dalej w Bazie wiedzy
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((g) => (
                <a
                  key={g.slug}
                  href={`/baza-wiedzy/${g.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/baza-wiedzy/${g.slug}`);
                  }}
                  className="group border border-line bg-sand/30 p-5 transition hover:border-forest/50 hover:bg-cream"
                >
                  <p className="text-[11px] tracking-[0.12em] text-sage uppercase">{g.category}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug font-medium text-ink group-hover:text-forest">
                    {g.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/65">{g.summary}</p>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <EditorialCtaBlock onNavigate={onNavigate} source={`guide_${guide.slug}`} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs font-medium tracking-[0.14em] uppercase">
          <a
            href="/baza-wiedzy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/baza-wiedzy');
            }}
            className="inline-flex items-center gap-1.5 text-ink/70 hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Wróć do Bazy wiedzy
          </a>
          <a
            href="/blog/trendy-ogrody-tarasy-2027"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog/trendy-ogrody-tarasy-2027');
            }}
            className="inline-flex items-center gap-1.5 text-forest hover:text-ink"
          >
            Trendy w ogrodach 2027
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
