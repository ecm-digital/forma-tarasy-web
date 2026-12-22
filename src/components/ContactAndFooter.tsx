import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND, NAV_LINKS, WHATSAPP_DEFAULT } from '../data/site';
import { submitLead, trackEvent } from '../lib/firebase';

export interface LeadContext {
  scope?: string;
  packageLabel?: string;
  area?: string;
  location?: string;
  summary?: string;
}

interface ContactProps {
  leadContext: LeadContext | null;
  onClearContext: () => void;
}

const INITIAL_FORM = {
  name: '',
  phone: '',
  location: '',
  email: '',
  area: '',
  scope: 'pakiet-komfort',
  timing: 'wiosna-2027',
  message: '',
  consent: false,
};

function formatMailtoBody(form: typeof INITIAL_FORM, summary?: string) {
  return [
    `Imię: ${form.name}`,
    `Telefon: ${form.phone}`,
    `Lokalizacja: ${form.location}`,
    `E-mail: ${form.email || '—'}`,
    `Metraż: ${form.area || '—'}`,
    `Zakres: ${form.scope}`,
    `Termin: ${form.timing}`,
    summary ? `Konfigurator: ${summary}` : '',
    '',
    form.message || '(Brak dodatkowej wiadomości)',
  ]
    .filter(Boolean)
    .join('\n');
}

export function Contact({ leadContext, onClearContext }: ContactProps) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fallbackNote, setFallbackNote] = useState('');
  const [leadRef, setLeadRef] = useState('');

  useEffect(() => {
    if (!leadContext) return;
    setForm((prev) => ({
      ...prev,
      scope: leadContext.scope ?? prev.scope,
      area: leadContext.area ?? prev.area,
      location: leadContext.location ?? prev.location,
    }));
  }, [leadContext]);

  function updateField<K extends keyof typeof INITIAL_FORM>(
    key: K,
    value: (typeof INITIAL_FORM)[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFallbackNote('');

    const combinedMessage = [
      leadContext?.summary ? `[Konfigurator] ${leadContext.summary}` : '',
      form.message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      location: form.location.trim(),
      area: form.area.trim(),
      scope: form.scope,
      timing: form.timing,
      message: combinedMessage,
      source: leadContext?.summary ? 'website-configurator-form' : 'website-form',
    };

    try {
      const id = await submitLead(payload);
      setLeadRef(id);
      setSent(true);
    } catch {
      await trackEvent('lead_fallback_mailto', { scope: form.scope });
      const subject = encodeURIComponent(
        `Bezpłatna wizja: ${form.scope} · ${form.location || 'Warszawa'}`,
      );
      const body = encodeURIComponent(formatMailtoBody(form, leadContext?.summary));
      window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
      setFallbackNote(
        'Zapis online chwilowo niedostępny — otworzyliśmy e-mail. Możesz też napisać na WhatsApp.',
      );
      setSent(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="kontakt" className="scroll-mt-24 border-t border-line bg-cream pb-16 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12 md:gap-16 md:px-8 md:py-28">
        <div className="md:col-span-5">
          <p className="text-[12px] tracking-[0.28em] text-sage uppercase">Kontakt i wizja</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
            Umów bezpłatną wizję lokalną.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
            Wystarczą 3 krótkie pola — oddzwonimy, żeby umówić 20-minutowy pomiar na działce i
            przygotować konkretny kosztorys w 48 godzin. {BRAND.response}
          </p>

          <dl className="mt-9 space-y-5 text-sm">
            <div>
              <dt className="text-ink/45">Telefon</dt>
              <dd className="mt-1">
                <a
                  href={BRAND.phoneHref}
                  className="text-lg font-medium text-ink hover:text-forest"
                  onClick={() => trackEvent('click_phone', { place: 'contact' })}
                >
                  {BRAND.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink/45">WhatsApp</dt>
              <dd className="mt-1">
                <a
                  href={WHATSAPP_DEFAULT}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg font-medium text-forest underline underline-offset-4 hover:text-ink"
                  onClick={() => trackEvent('click_whatsapp', { place: 'contact' })}
                >
                  Wyślij 2–3 zdjęcia działki
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink/45">E-mail</dt>
              <dd className="mt-1">
                <a href={`mailto:${BRAND.email}`} className="text-lg hover:text-forest">
                  {BRAND.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink/45">Teren</dt>
              <dd className="mt-1 text-base text-ink/85">{BRAND.city}</dd>
            </div>
            <div>
              <dt className="text-ink/45">Godziny</dt>
              <dd className="mt-1 text-base text-ink/85">{BRAND.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="border border-line bg-sand/65 p-6 md:col-span-7 md:p-10">
          {leadContext?.packageLabel || leadContext?.summary ? (
            <div
              data-testid="selected-context-chip"
              className="mb-6 flex items-start justify-between gap-4 border border-forest/25 bg-forest px-4 py-3.5 text-cream"
            >
              <div className="text-xs leading-relaxed sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-brass uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Wybrany zakres
                </span>
                <p className="mt-1 font-medium text-cream">
                  {leadContext.packageLabel ?? 'Konfiguracja z kalkulatora'}
                </p>
                {leadContext.summary ? (
                  <p className="mt-0.5 text-xs text-cream/75">{leadContext.summary}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={onClearContext}
                aria-label="Zmień lub usuń wybrany pakiet"
                className="inline-flex shrink-0 items-center gap-1 border border-cream/30 px-2.5 py-1 text-[11px] tracking-[0.12em] text-cream/90 uppercase hover:bg-cream hover:text-ink"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                Zmień
              </button>
            </div>
          ) : null}

          {sent ? (
            <div className="flex min-h-80 flex-col justify-center">
              <p className="font-display text-4xl">Dziękujemy.</p>
              <p className="mt-4 max-w-md text-ink/75">
                {leadRef
                  ? 'Zapytanie zapisane. Oddzwonimy z propozycją terminu bezpłatnej wizji — zwykle jeszcze dziś.'
                  : 'Zapytanie przygotowane. Jeśli program pocztowy się nie otworzył, napisz do nas na WhatsApp.'}
              </p>
              {fallbackNote ? (
                <p className="mt-3 max-w-md text-sm text-moss">{fallbackNote}</p>
              ) : null}
              {leadRef ? (
                <p className="mt-2 text-xs tracking-wide text-ink/45">Ref: {leadRef.slice(0, 8)}</p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_DEFAULT}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#1f5c3a] px-5 py-3 text-[13px] tracking-[0.16em] text-cream uppercase"
                  onClick={() => trackEvent('click_whatsapp', { place: 'thanks' })}
                >
                  Doślij zdjęcia na WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setLeadRef('');
                    setFallbackNote('');
                    setForm(INITIAL_FORM);
                  }}
                  className="border border-ink px-5 py-3 text-[13px] tracking-[0.16em] uppercase"
                >
                  Nowe zapytanie
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span>Imię *</span>
                <input
                  name="name"
                  required
                  placeholder="np. Michał"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="border-b border-ink/25 bg-transparent py-2.5 transition outline-none focus:border-forest"
                />
              </label>

              <label className="grid gap-2 text-sm">
                <span>Telefon *</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="+48 500 000 000"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="border-b border-ink/25 bg-transparent py-2.5 transition outline-none focus:border-forest"
                />
              </label>

              <label className="grid gap-2 text-sm md:col-span-2">
                <span>Dzielnica lub miejscowość *</span>
                <input
                  name="location"
                  required
                  placeholder="np. Marki, Ząbki, Białołęka, Bemowo, Wołomin"
                  value={form.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="border-b border-ink/25 bg-transparent py-2.5 transition outline-none focus:border-forest"
                />
              </label>

              <label className="grid gap-2 text-sm">
                <span>Zakres / pakiet</span>
                <select
                  name="scope"
                  value={form.scope}
                  onChange={(e) => updateField('scope', e.target.value)}
                  className="border-b border-ink/25 bg-transparent py-2.5 outline-none focus:border-forest"
                >
                  <option value="pakiet-start">Pakiet Start (6 900–7 500 zł)</option>
                  <option value="pakiet-komfort">Pakiet Komfort (ok. 10 000 zł)</option>
                  <option value="pakiet-premium">Pakiet Premium (ok. 15 000 zł)</option>
                  <option value="taras-i-ogrod">Taras i ogród (indywidualnie)</option>
                  <option value="pielegnacja">Rewitalizacja ogrodu</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm">
                <span>Orientacyjny metraż (opcjonalnie)</span>
                <input
                  name="area"
                  placeholder="np. 30 m² ogródek / 20 m² taras"
                  value={form.area}
                  onChange={(e) => updateField('area', e.target.value)}
                  className="border-b border-ink/25 bg-transparent py-2.5 transition outline-none focus:border-forest"
                />
              </label>

              <label className="grid gap-2 text-sm md:col-span-2">
                <span>Dodatkowe informacje (opcjonalnie)</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Możesz dopisać preferowany materiał, termin albo pytania przed wizją."
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className="border-b border-ink/25 bg-transparent py-2.5 outline-none focus:border-forest"
                />
              </label>

              <label className="flex items-start gap-3 text-xs leading-relaxed text-ink/70 md:col-span-2">
                <input
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-0.5 accent-forest"
                />
                <span>
                  Wyrażam zgodę na kontakt telefoniczny lub e-mailowy w sprawie bezpłatnej wizji
                  lokalnej i wyceny. Danych używamy wyłącznie do obsługi zapytania.
                </span>
              </label>

              <div className="flex flex-wrap gap-3 pt-1 md:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-forest px-6 py-4 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition hover:bg-ink disabled:opacity-60 sm:text-[13px]"
                >
                  {submitting ? 'Wysyłanie…' : 'Umów bezpłatną wizję'}
                </button>
                <a
                  href={WHATSAPP_DEFAULT}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-ink px-6 py-4 text-[12px] font-medium tracking-[0.16em] uppercase transition hover:bg-ink hover:text-cream sm:text-[13px]"
                  onClick={() => trackEvent('click_whatsapp', { place: 'form_alt' })}
                >
                  Wolę WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer({ onNavigate }: { onNavigate?: (to: string) => void }) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-line bg-cream pb-20 md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="text-sm font-medium tracking-[0.28em]"
          >
            {BRAND.name}
          </a>
          <p className="mt-3 max-w-xs text-sm text-ink/60">
            {BRAND.tagline}. Projekt, realizacja tarasów i ogrodów w Warszawie i powiecie
            wołomińskim.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70" aria-label="Stopka">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a href="/realizacja/" className="hover:text-ink">
            Realizacja: Łomianki
          </a>
          <a
            href="/#kontakt"
            onClick={(e) => handleNav(e, '/#kontakt')}
            className="hover:text-ink"
          >
            Kontakt
          </a>
        </nav>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-line px-5 py-6 text-xs text-ink/45 md:flex-row md:px-8">
        <p>
          © {new Date().getFullYear()} {BRAND.name}. Wszelkie prawa zastrzeżone.
        </p>
        <p>
          {BRAND.phone} · {BRAND.email} · {BRAND.city} · {BRAND.website}
        </p>
      </div>
    </footer>
  );
}

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      data-testid="mobile-sticky-cta"
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-cream/95 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={BRAND.phoneHref}
          className="flex min-h-11 items-center justify-center gap-2 bg-ink px-3 py-2.5 text-[12px] font-medium tracking-[0.14em] text-cream uppercase"
          onClick={() => trackEvent('click_phone', { place: 'sticky' })}
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          Zadzwoń
        </a>
        <a
          href={WHATSAPP_DEFAULT}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center justify-center gap-2 bg-[#1f5c3a] px-3 py-2.5 text-[12px] font-medium tracking-[0.14em] text-cream uppercase"
          onClick={() => trackEvent('click_whatsapp', { place: 'sticky' })}
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
