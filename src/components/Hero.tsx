import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { UI_COPY, t } from '../i18n/translations';
import type { Locale, SiteConfig } from '../types';

interface HeroProps {
  config: SiteConfig;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onOpenReservation: () => void;
}

export function Hero({
  config,
  locale,
  onLocaleChange,
  onOpenReservation,
}: HeroProps) {
  return (
    <header className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-sumi">
      {/* Background editorial photography (LCP candidate: high fetchpriority, eager) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={config.heroImage}
          alt={t(config.heroImageAlt, locale)}
          fetchPriority="high"
          width={1600}
          height={900}
          className="h-full w-full object-cover object-[68%_center] opacity-75 sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sumi/80 via-sumi/45 to-sumi" />
        <div className="absolute inset-0 bg-gradient-to-r from-sumi/92 via-sumi/60 to-sumi/20" />
      </div>

      {/* Static top header (no sticky bar) with brand mark and PT | EN switcher */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
        <a
          href="#top"
          id="top"
          className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kintsugi"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-kintsugi/45 bg-sumi/60 font-serif text-lg tracking-wider text-washi backdrop-blur-sm transition group-hover:border-kintsugi">
            M
          </span>
          <span className="font-serif text-lg tracking-[0.22em] text-washi uppercase">
            {config.brandName}
          </span>
        </a>

        <div
          role="group"
          aria-label={t(UI_COPY.langSwitcherAria, locale)}
          className="inline-flex items-center rounded-full border border-washi/15 bg-sumi/65 p-1 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => onLocaleChange('pt')}
            aria-pressed={locale === 'pt'}
            className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.18em] transition ${
              locale === 'pt'
                ? 'bg-kintsugi text-sumi'
                : 'text-washi/70 hover:text-washi'
            }`}
          >
            PT
          </button>
          <button
            type="button"
            onClick={() => onLocaleChange('en')}
            aria-pressed={locale === 'en'}
            className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.18em] transition ${
              locale === 'en'
                ? 'bg-kintsugi text-sumi'
                : 'text-washi/70 hover:text-washi'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* Main Hero Editorial Block */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pt-16 pb-12 sm:justify-center sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          {/* Discreet clickable destination location -> opens Google Maps directly */}
          <a
            href={config.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(UI_COPY.hero.openMapsAria, locale)}
            className="group mb-7 inline-flex items-center gap-2 rounded-full border border-washi/15 bg-sumi/60 px-3.5 py-1.5 text-xs tracking-[0.12em] text-washi/85 backdrop-blur-md transition hover:border-kintsugi/55 hover:text-kintsugi-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
          >
            <MapPin className="h-3.5 w-3.5 text-kintsugi" aria-hidden="true" />
            <span>{t(config.location.shortLabel, locale)}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-washi/55 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kintsugi"
              aria-hidden="true"
            />
          </a>

          <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-kintsugi uppercase sm:text-xs">
            {t(config.heroEyebrow, locale)}
          </p>

          <h1 className="font-serif text-5xl leading-[1.02] font-normal tracking-tight text-washi sm:text-6xl md:text-7xl">
            {config.brandName}
          </h1>

          <p className="mt-4 font-serif text-2xl font-normal italic text-washi/90 sm:text-3xl">
            {t(config.tagline, locale)}
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed font-light text-washi/75 sm:text-base">
            {t(config.heroSubtitle, locale)}
          </p>

          {/* Primary CTA + Discreet Catalog Anchor */}
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-kintsugi px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-sumi uppercase transition hover:bg-kintsugi-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi sm:w-auto"
            >
              {t(UI_COPY.hero.reserveCta, locale)}
            </button>

            <a
              href="#catalogo"
              className="group inline-flex items-center gap-2 py-2 text-xs font-medium tracking-[0.2em] text-washi/80 uppercase transition hover:text-kintsugi-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kintsugi"
            >
              <span>{t(UI_COPY.hero.exploreCatalog, locale)}</span>
              <ArrowDown
                className="h-3.5 w-3.5 text-kintsugi transition group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle bottom meta strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-washi/10 px-5 py-4 text-[11px] tracking-[0.18em] text-ash uppercase sm:px-8">
        <span>{t(config.hours.display, locale)}</span>
        <span className="hidden sm:inline">
          {t(UI_COPY.hero.dualityBadge, locale)}
        </span>
      </div>
    </header>
  );
}
