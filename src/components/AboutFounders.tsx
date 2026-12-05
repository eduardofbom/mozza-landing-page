import { UI_COPY, t } from '../i18n/translations';
import type { Locale, SiteConfig } from '../types';

interface AboutFoundersProps {
  config: SiteConfig;
  locale: Locale;
}

export function AboutFounders({ config, locale }: AboutFoundersProps) {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="relative border-t border-washi/8 bg-sumi py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Intro */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] text-kintsugi uppercase">
            {t(config.about.eyebrow, locale)}
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-serif text-4xl font-normal tracking-tight text-washi sm:text-5xl"
          >
            {t(config.about.title, locale)}
          </h2>
          <p className="mt-5 text-sm leading-relaxed font-light text-ash sm:text-base">
            {t(config.about.description, locale)}
          </p>
        </div>

        {/* Two Paired Founder Portrait Blocks (Equal Visual Weight: Cuisine x Mixology) */}
        <div className="mt-14 sm:mt-16">
          <p className="mb-6 text-center text-[11px] tracking-[0.25em] text-washi/45 uppercase">
            {t(UI_COPY.about.craftLabel, locale)}
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {config.founders.map((founder) => (
              <article
                key={founder.id}
                className="group overflow-hidden rounded-2xl border border-washi/10 bg-basalt transition hover:border-kintsugi/30"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-dark">
                  <img
                    src={founder.image}
                    alt={t(founder.imageAlt, locale)}
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt via-basalt/15 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-washi/15 bg-sumi/75 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-kintsugi uppercase backdrop-blur-md">
                    {t(founder.pillarLabel, locale)}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-normal text-washi sm:text-3xl">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-xs tracking-[0.18em] text-kintsugi/90 uppercase">
                    {t(founder.role, locale)}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed font-light text-ash">
                    {t(founder.bio, locale)}
                  </p>
                  <blockquote className="mt-5 border-l border-kintsugi/45 pl-4 font-serif text-base italic text-washi/85">
                    {t(founder.quote, locale)}
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
