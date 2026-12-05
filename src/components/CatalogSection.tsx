import { useState } from 'react';
import { Sparkles, UtensilsCrossed, Wine } from 'lucide-react';
import { UI_COPY, t } from '../i18n/translations';
import type {
  CatalogItem,
  Locale,
  PrimaryFilter,
  SubFilter,
} from '../types';
import { SUBCATEGORIES_BY_PILLAR, filterCatalogItems } from '../utils/catalog';

interface CatalogSectionProps {
  items: CatalogItem[];
  locale: Locale;
  onSelectItem: (item: CatalogItem) => void;
}

export function CatalogSection({
  items,
  locale,
  onSelectItem,
}: CatalogSectionProps) {
  const [primaryFilter, setPrimaryFilter] = useState<PrimaryFilter>('all');
  const [subFilter, setSubFilter] = useState<SubFilter>('all');

  const handlePrimaryChange = (next: PrimaryFilter) => {
    setPrimaryFilter(next);
    setSubFilter('all');
  };

  const visibleItems = filterCatalogItems(items, primaryFilter, subFilter);
  const availableSubcategories =
    primaryFilter === 'all' ? [] : SUBCATEGORIES_BY_PILLAR[primaryFilter];

  const primaryTabs: { id: PrimaryFilter; label: string }[] = [
    { id: 'all', label: t(UI_COPY.catalog.primaryTabs.all, locale) },
    {
      id: 'gastronomy',
      label: t(UI_COPY.catalog.primaryTabs.gastronomy, locale),
    },
    { id: 'mixology', label: t(UI_COPY.catalog.primaryTabs.mixology, locale) },
  ];

  return (
    <section
      id="catalogo"
      aria-labelledby="catalog-heading"
      className="relative border-t border-washi/8 bg-sumi py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] text-kintsugi uppercase">
            {t(UI_COPY.catalog.eyebrow, locale)}
          </p>
          <h2
            id="catalog-heading"
            className="mt-3 font-serif text-4xl font-normal tracking-tight text-washi sm:text-5xl"
          >
            {t(UI_COPY.catalog.title, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed font-light text-ash sm:text-base">
            {t(UI_COPY.catalog.subtitle, locale)}
          </p>
        </div>

        {/* Primary Dual-Pillar Switch: Destaques | Gastronomia | Coquetelaria */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <div
            role="tablist"
            aria-label={t(UI_COPY.catalog.eyebrow, locale)}
            className="grid w-full max-w-lg grid-cols-3 rounded-full border border-washi/12 bg-basalt p-1.5"
          >
            {primaryTabs.map((tab) => {
              const isActive = primaryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handlePrimaryChange(tab.id)}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 py-2.5 text-[10px] font-medium tracking-[0.08em] uppercase transition sm:px-3 sm:text-xs sm:tracking-[0.14em] ${
                    isActive
                      ? 'bg-kintsugi text-sumi shadow-sm'
                      : 'text-washi/70 hover:text-washi'
                  }`}
                >
                  {tab.id === 'all' && (
                    <Sparkles className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
                  )}
                  {tab.id === 'gastronomy' && (
                    <UtensilsCrossed
                      className="hidden h-3.5 w-3.5 sm:inline"
                      aria-hidden="true"
                    />
                  )}
                  {tab.id === 'mixology' && (
                    <Wine className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Subcategory Chips (shown for Gastronomia or Coquetelaria) */}
          {availableSubcategories.length > 0 ? (
            <div
              role="group"
              aria-label={t(UI_COPY.catalog.pillars[primaryFilter as 'gastronomy' | 'mixology'], locale)}
              className="flex flex-wrap items-center justify-center gap-2 pt-1"
            >
              <button
                type="button"
                onClick={() => setSubFilter('all')}
                aria-pressed={subFilter === 'all'}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs tracking-[0.12em] transition ${
                  subFilter === 'all'
                    ? 'border-kintsugi/70 bg-kintsugi/15 text-kintsugi-light'
                    : 'border-washi/12 bg-transparent text-ash hover:border-washi/30 hover:text-washi'
                }`}
              >
                {t(UI_COPY.catalog.subAll, locale)}
              </button>

              {availableSubcategories.map((sub) => {
                const isActive = subFilter === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubFilter(sub)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs tracking-[0.12em] transition ${
                      isActive
                        ? 'border-kintsugi/70 bg-kintsugi/15 text-kintsugi-light'
                        : 'border-washi/12 bg-transparent text-ash hover:border-washi/30 hover:text-washi'
                    }`}
                  >
                    {t(UI_COPY.catalog.subcategories[sub], locale)}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Curated Grid (No prices in v1; clean cards opening Detail Modal) */}
        {visibleItems.length === 0 ? (
          <p className="mt-14 text-center text-sm text-ash">
            {t(UI_COPY.catalog.emptyState, locale)}
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-washi/10 bg-basalt text-left transition duration-300 hover:border-kintsugi/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-dark">
                  <img
                    src={item.image}
                    alt={t(item.imageAlt, locale)}
                    loading="lazy"
                    width={768}
                    height={1024}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt/90 via-transparent to-sumi/20" />

                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-washi/15 bg-sumi/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-washi/90 uppercase backdrop-blur-md">
                      {t(UI_COPY.catalog.pillars[item.pillar], locale)}
                    </span>
                    {item.shortTag ? (
                      <span className="rounded-full border border-kintsugi/40 bg-sumi/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-kintsugi uppercase backdrop-blur-md">
                        {t(item.shortTag, locale)}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] text-ash uppercase">
                      {t(UI_COPY.catalog.subcategories[item.category], locale)}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl leading-snug font-normal text-washi transition group-hover:text-kintsugi-light">
                      {t(item.name, locale)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed font-light text-ash sm:text-sm">
                      {t(item.summary, locale)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-washi/8 pt-3.5 text-[11px] tracking-[0.18em] text-kintsugi/90 uppercase">
                    <span>{t(UI_COPY.catalog.viewDetails, locale)}</span>
                    <span
                      aria-hidden="true"
                      className="transition group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
