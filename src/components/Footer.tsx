import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { UI_COPY, t } from '../i18n/translations';
import type { Locale, SiteConfig } from '../types';
import { buildWhatsAppUrl } from '../utils/reservation';

interface FooterProps {
  config: SiteConfig;
  locale: Locale;
}

export function Footer({ config, locale }: FooterProps) {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    config.reservation.whatsappNumber,
    config.social.quickQuestionMessagePt,
  );

  return (
    <footer
      id="contato"
      className="border-t border-washi/10 bg-sumi pt-16 pb-10 text-washi"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {/* Localização (sem iframe na v1) */}
          <div>
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-kintsugi uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.footer.locationTitle, locale)}</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-washi/90">
              {config.location.fullAddress}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={config.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-washi/15 bg-basalt px-4 py-2 text-xs text-washi/85 transition hover:border-kintsugi/55 hover:text-kintsugi-light"
              >
                <span>{t(UI_COPY.footer.openGoogleMaps, locale)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={config.location.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-washi/15 bg-basalt px-4 py-2 text-xs text-washi/85 transition hover:border-kintsugi/55 hover:text-kintsugi-light"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.footer.openWaze, locale)}</span>
              </a>
            </div>
          </div>

          {/* Funcionamento */}
          <div>
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-kintsugi uppercase">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.footer.hoursTitle, locale)}</span>
            </p>
            <p className="mt-4 text-sm font-medium text-washi/90">
              {t(config.hours.display, locale)}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ash">
              {t(config.hours.closedNote, locale)}
            </p>
          </div>

          {/* Redes Sociais & Contato Direto */}
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-kintsugi uppercase">
              {t(UI_COPY.footer.contactTitle, locale)}
            </p>

            <div className="mt-4 flex flex-col items-start gap-3">
              <a
                href={config.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-kintsugi/35 bg-kintsugi/10 px-4 py-2.5 text-xs font-medium tracking-[0.1em] text-kintsugi-light transition hover:border-kintsugi hover:bg-kintsugi/18"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.footer.instagramCta, locale)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-washi/80 transition hover:text-kintsugi-light"
              >
                <MessageCircle
                  className="h-4 w-4 text-kintsugi"
                  aria-hidden="true"
                />
                <span>{t(UI_COPY.footer.whatsappCta, locale)}</span>
              </a>

              <p className="text-xs text-ash">
                WhatsApp: {config.reservation.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-washi/8 pt-7 text-xs text-ash sm:flex-row">
          <p className="font-serif text-base tracking-[0.2em] text-washi/85 uppercase">
            {config.brandName}
          </p>
          <p>
            © {new Date().getFullYear()} {config.brandName}.{' '}
            {t(UI_COPY.footer.rights, locale)}
          </p>
        </div>
      </div>
    </footer>
  );
}
