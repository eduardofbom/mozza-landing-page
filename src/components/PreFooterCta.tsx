import { UI_COPY, t } from '../i18n/translations';
import type { Locale } from '../types';

interface PreFooterCtaProps {
  locale: Locale;
  onOpenReservation: () => void;
}

export function PreFooterCta({ locale, onOpenReservation }: PreFooterCtaProps) {
  return (
    <section
      aria-labelledby="prefooter-cta-heading"
      className="relative overflow-hidden border-t border-washi/8 bg-basalt py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,164,108,0.10),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.28em] text-kintsugi uppercase">
          {t(UI_COPY.preFooter.eyebrow, locale)}
        </p>

        <h2
          id="prefooter-cta-heading"
          className="mt-3 font-serif text-4xl font-normal tracking-tight text-washi sm:text-5xl"
        >
          {t(UI_COPY.preFooter.title, locale)}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed font-light text-ash sm:text-base">
          {t(UI_COPY.preFooter.description, locale)}
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-kintsugi px-9 py-3.5 text-xs font-semibold tracking-[0.2em] text-sumi uppercase transition hover:bg-kintsugi-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
          >
            {t(UI_COPY.preFooter.cta, locale)}
          </button>
        </div>
      </div>
    </section>
  );
}
