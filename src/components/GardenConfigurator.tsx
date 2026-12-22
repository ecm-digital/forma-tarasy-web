import { useMemo, useState } from 'react';
import { ArrowRight, Check, MessageCircle, SlidersHorizontal } from 'lucide-react';
import {
  CONFIG_ADDONS,
  CONFIG_AREAS,
  CONFIG_MATERIALS,
  CONFIG_PROPERTIES,
  buildWhatsAppConfiguratorUrl,
  calculateConfiguratorEstimate,
} from '../data/site';
import { trackEvent } from '../lib/firebase';
import { Reveal } from './Reveal';

export interface ConfiguratorTransfer {
  scope: string;
  packageLabel: string;
  area: string;
  summary: string;
}

interface GardenConfiguratorProps {
  onApplyToForm: (data: ConfiguratorTransfer) => void;
}

export function GardenConfigurator({ onApplyToForm }: GardenConfiguratorProps) {
  const [areaId, setAreaId] = useState(CONFIG_AREAS[1].id);
  const [propertyId, setPropertyId] = useState(CONFIG_PROPERTIES[0].id);
  const [materialId, setMaterialId] = useState(CONFIG_MATERIALS[0].id);
  const [addonIds, setAddonIds] = useState<string[]>(['prywatnosc']);

  const property = CONFIG_PROPERTIES.find((p) => p.id === propertyId) ?? CONFIG_PROPERTIES[0];

  const estimate = useMemo(
    () => calculateConfiguratorEstimate({ areaId, materialId, addonIds }),
    [areaId, materialId, addonIds],
  );

  const toggleAddon = (id: string) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppConfiguratorUrl({
        areaLabel: estimate.area.label,
        propertyLabel: property.label,
        materialLabel: estimate.material.label,
        addons: estimate.addons.map((a) => a.label),
        recommendedTier: estimate.recommendedTier,
        priceRange: estimate.priceRange,
      }),
    [estimate, property.label],
  );

  const handleApplyToForm = () => {
    const addonSummary = estimate.addons.length
      ? estimate.addons.map((a) => a.label).join(', ')
      : 'bez dodatków';
    const summary = `${property.label}, ${estimate.area.label} · ${estimate.material.label} · Dodatki: ${addonSummary} · Szacunek: ${estimate.priceRange}`;

    trackEvent('configurator_to_form', {
      tier: estimate.recommendedTier,
      area: estimate.area.label,
      material: estimate.material.label,
    });

    onApplyToForm({
      scope: estimate.scopeValue,
      packageLabel: `${estimate.recommendedTier} (${estimate.priceRange})`,
      area: estimate.area.label,
      summary,
    });
  };

  return (
    <section id="wycena" className="scroll-mt-24 border-t border-line bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[12px] tracking-[0.26em] text-sage uppercase">
                <SlidersHorizontal className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                Interaktywny konfigurator · 20 sekund
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                Sprawdź orientacyjny budżet i pakiet.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70 md:text-base">
              Zaznacz metraż, materiał tarasu i dodatki — od razu pokażemy dopasowany pakiet oraz
              realne widełki brutto przed bezpłatną wizją lokalną.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column: 3 steps */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1 */}
            <div className="border border-line bg-sand/35 p-5 sm:p-7">
              <p className="text-[11px] font-medium tracking-[0.22em] text-sage uppercase">
                Krok 01 · Zabudowa i metraż ogródka
              </p>

              <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Typ zabudowy">
                {CONFIG_PROPERTIES.map((item) => {
                  const active = item.id === propertyId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPropertyId(item.id)}
                      className={`border px-3.5 py-2 text-xs tracking-[0.06em] transition sm:text-sm ${
                        active
                          ? 'border-forest bg-forest text-cream'
                          : 'border-line bg-cream text-ink/80 hover:border-forest'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                role="radiogroup"
                aria-label="Metraż ogródka"
              >
                {CONFIG_AREAS.map((opt) => {
                  const active = opt.id === areaId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setAreaId(opt.id)}
                      className={`border p-3.5 text-left transition ${
                        active
                          ? 'border-forest bg-forest text-cream'
                          : 'border-line bg-cream text-ink hover:border-forest'
                      }`}
                    >
                      <span className="block font-display text-xl leading-tight sm:text-2xl">
                        {opt.label}
                      </span>
                      <span
                        className={`mt-1 block text-[11px] leading-snug ${
                          active ? 'text-cream/75' : 'text-ink/55'
                        }`}
                      >
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="border border-line bg-sand/35 p-5 sm:p-7">
              <p className="text-[11px] font-medium tracking-[0.22em] text-sage uppercase">
                Krok 02 · Materiał tarasu
              </p>
              <div
                className="mt-4 grid gap-3 sm:grid-cols-3"
                role="radiogroup"
                aria-label="Materiał tarasu"
              >
                {CONFIG_MATERIALS.map((mat) => {
                  const active = mat.id === materialId;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setMaterialId(mat.id)}
                      className={`flex flex-col justify-between border p-4 text-left transition ${
                        active
                          ? 'border-forest bg-forest text-cream'
                          : 'border-line bg-cream text-ink hover:border-forest'
                      }`}
                    >
                      <div>
                        <span
                          className="block h-3 w-full border border-black/10"
                          style={{ background: mat.swatch }}
                        />
                        <span className="mt-3 block font-display text-2xl leading-snug">
                          {mat.label}
                        </span>
                        <span
                          className={`mt-1.5 block text-xs leading-relaxed ${
                            active ? 'text-cream/75' : 'text-ink/65'
                          }`}
                        >
                          {mat.subtitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="border border-line bg-sand/35 p-5 sm:p-7">
              <p className="text-[11px] font-medium tracking-[0.22em] text-sage uppercase">
                Krok 03 · Dodatki do ogródka (opcjonalnie)
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {CONFIG_ADDONS.map((addon) => {
                  const active = addonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-start justify-between gap-3 border p-4 text-left transition ${
                        active
                          ? 'border-forest bg-forest text-cream'
                          : 'border-line bg-cream text-ink hover:border-forest'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-medium">{addon.label}</span>
                        <span
                          className={`mt-0.5 block text-xs ${
                            active ? 'text-cream/75' : 'text-ink/60'
                          }`}
                        >
                          {addon.hint}
                        </span>
                      </div>
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                          active
                            ? 'border-brass bg-brass text-ink'
                            : 'border-line bg-transparent text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: live summary */}
          <aside
            aria-live="polite"
            className="flex flex-col justify-between border border-forest bg-forest p-6 text-cream sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-medium tracking-[0.22em] text-brass uppercase">
                  Rekomendacja na żywo
                </p>
                <span className="border border-brass/40 px-2.5 py-0.5 text-[11px] tracking-[0.12em] text-brass uppercase">
                  {estimate.recommendedTier}
                </span>
              </div>

              <p
                data-testid="configurator-price"
                className="mt-5 font-display text-4xl leading-none tracking-tight text-cream sm:text-5xl"
              >
                {estimate.priceRange}
              </p>

              <p className="mt-3 text-xs tracking-[0.1em] text-cream/70 uppercase">
                Szacowany czas prac: {estimate.daysLabel} · Rozliczenie 50/50
              </p>

              <dl className="mt-6 space-y-3 border-y border-cream/15 py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Zabudowa i metraż</dt>
                  <dd className="text-right font-medium">
                    {property.label} · {estimate.area.label}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Materiał tarasu</dt>
                  <dd className="text-right font-medium">{estimate.material.label}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Wybrane dodatki</dt>
                  <dd className="text-right font-medium">
                    {estimate.addons.length
                      ? estimate.addons.map((a) => a.label).join(', ')
                      : 'Zakres bazowy'}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-cream/65">
                Widełki orientacyjne dla Warszawy i powiatu wołomińskiego. Dokładny kosztorys
                przygotowujemy w 48 h po bezpłatnej wizji lokalnej.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                data-testid="configurator-apply"
                onClick={handleApplyToForm}
                className="inline-flex items-center justify-center gap-2 bg-cream px-5 py-4 text-[12px] font-medium tracking-[0.15em] text-ink uppercase transition hover:bg-sand sm:text-[13px]"
              >
                Przekaż konfigurację do formularza
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-cream/30 bg-[#1f5c3a] px-5 py-3.5 text-[12px] font-medium tracking-[0.15em] text-cream uppercase transition hover:bg-moss sm:text-[13px]"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    place: 'configurator',
                    area: estimate.area.label,
                    material: estimate.material.label,
                    tier: estimate.recommendedTier,
                  })
                }
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Wyślij konfigurację na WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
