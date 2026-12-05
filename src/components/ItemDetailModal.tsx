import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { UI_COPY, t } from '../i18n/translations';
import type { CatalogItem, Locale } from '../types';
import { findCatalogItemById } from '../utils/catalog';
import { ModalDialog } from './ModalDialog';

interface ItemDetailModalProps {
  item: CatalogItem | null;
  previousItem: CatalogItem | null;
  allItems: CatalogItem[];
  locale: Locale;
  onClose: () => void;
  onNavigateToPairing: (pairedItem: CatalogItem, fromItem: CatalogItem) => void;
  onGoBack: () => void;
}

export function ItemDetailModal({
  item,
  previousItem,
  allItems,
  locale,
  onClose,
  onNavigateToPairing,
  onGoBack,
}: ItemDetailModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll modal back to top smoothly whenever user cross-navigates to a paired item
  useEffect(() => {
    if (item && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [item]);

  const pairedItem = item
    ? findCatalogItemById(allItems, item.pairedItemId)
    : undefined;

  return (
    <ModalDialog
      isOpen={Boolean(item)}
      onClose={onClose}
      labelledBy="item-detail-title"
      closeLabel={t(UI_COPY.itemModal.closeAria, locale)}
      maxWidthClass="max-w-2xl"
    >
      {item ? (
        <div
          ref={scrollContainerRef}
          className="mozza-scroll max-h-[88dvh] overflow-y-auto"
        >
          {/* Enlarged Hero Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-dark sm:aspect-[16/10]">
            <img
              src={item.image}
              alt={t(item.imageAlt, locale)}
              width={900}
              height={600}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt via-basalt/15 to-transparent" />

            {previousItem ? (
              <button
                type="button"
                onClick={onGoBack}
                className="absolute top-3.5 left-3.5 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-washi/15 bg-sumi/80 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-washi/90 backdrop-blur-md transition hover:border-kintsugi/50 hover:text-kintsugi"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {t(UI_COPY.itemModal.backToPrevious, locale)}{' '}
                  {t(previousItem.name, locale)}
                </span>
              </button>
            ) : null}
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.22em] uppercase">
              <span className="text-kintsugi">
                {t(UI_COPY.catalog.pillars[item.pillar], locale)}
              </span>
              <span className="text-washi/30" aria-hidden="true">
                •
              </span>
              <span className="text-ash">
                {t(UI_COPY.catalog.subcategories[item.category], locale)}
              </span>
              {item.shortTag ? (
                <>
                  <span className="text-washi/30" aria-hidden="true">
                    •
                  </span>
                  <span className="text-washi/80">
                    {t(item.shortTag, locale)}
                  </span>
                </>
              ) : null}
            </div>

            <h2
              id="item-detail-title"
              className="mt-2 font-serif text-3xl font-normal text-washi sm:text-4xl"
            >
              {t(item.name, locale)}
            </h2>

            <p className="mt-4 text-sm leading-relaxed font-light text-washi/80 sm:text-base">
              {t(item.description, locale)}
            </p>

            {/* Optional attributes for dishes */}
            {item.attributes && item.attributes.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {item.attributes.map((attr) => (
                  <span
                    key={attr.pt}
                    className="rounded-full border border-washi/12 bg-slate-dark px-3 py-1 text-[11px] tracking-[0.12em] text-ash"
                  >
                    {t(attr, locale)}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Sensory Notes for Drinks */}
            {item.pillar === 'mixology' &&
            item.sensoryNotes &&
            item.sensoryNotes.length > 0 ? (
              <div className="mt-6 rounded-xl border border-washi/10 bg-sumi/65 p-4">
                <p className="text-[10px] font-medium tracking-[0.24em] text-kintsugi uppercase">
                  {t(UI_COPY.itemModal.sensoryTitle, locale)}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.sensoryNotes.map((note) => (
                    <span
                      key={note.pt}
                      className="rounded-full border border-kintsugi/35 bg-kintsugi/10 px-3 py-1 text-xs text-kintsugi-light"
                    >
                      {t(note, locale)}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Interactive Cross-Linked Pairing (Dish <-> Drink) */}
            {pairedItem ? (
              <div className="mt-6 rounded-xl border border-kintsugi/25 bg-sumi/70 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.24em] text-kintsugi uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {item.pillar === 'gastronomy'
                      ? t(UI_COPY.itemModal.pairingDishTitle, locale)
                      : t(UI_COPY.itemModal.pairingDrinkTitle, locale)}
                  </span>
                </div>

                {item.pairingNote ? (
                  <p className="mt-2.5 text-xs leading-relaxed font-light text-ash sm:text-sm">
                    {t(item.pairingNote, locale)}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={() => onNavigateToPairing(pairedItem, item)}
                  className="group mt-4 flex w-full cursor-pointer items-center gap-3.5 rounded-xl border border-washi/12 bg-basalt p-3 text-left transition hover:border-kintsugi/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
                >
                  <img
                    src={pairedItem.image}
                    alt={t(pairedItem.imageAlt, locale)}
                    width={64}
                    height={64}
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] tracking-[0.2em] text-ash uppercase">
                      {t(UI_COPY.catalog.pillars[pairedItem.pillar], locale)}
                    </p>
                    <p className="truncate font-serif text-lg text-washi transition group-hover:text-kintsugi-light">
                      {t(pairedItem.name, locale)}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium tracking-[0.14em] text-kintsugi uppercase">
                    <span className="hidden sm:inline">
                      {t(UI_COPY.itemModal.openPairingCta, locale)}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </ModalDialog>
  );
}
