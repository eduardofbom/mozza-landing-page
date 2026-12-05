import { useState, type FormEvent } from 'react';
import { AlertCircle, Calendar, Clock, Info, MessageCircle, Minus, Plus, Users } from 'lucide-react';
import { UI_COPY, t } from '../i18n/translations';
import type { Locale, SiteConfig } from '../types';
import {
  buildReservationWhatsAppUrl,
  formatIsoDate,
  getNextOpenIsoDate,
  validateReservationDate,
} from '../utils/reservation';
import { ModalDialog } from './ModalDialog';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: SiteConfig;
  locale: Locale;
}

export function ReservationModal({
  isOpen,
  onClose,
  config,
  locale,
}: ReservationModalProps) {
  const todayIso = formatIsoDate(new Date());
  const defaultDate = getNextOpenIsoDate(config.hours.closedDays);
  const defaultSlot = config.reservation.slots[0]?.label ?? '';

  const [name, setName] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [slot, setSlot] = useState(defaultSlot);
  const [guests, setGuests] = useState<number>(2);
  const [notes, setNotes] = useState('');

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const nameError =
    name.trim().length < 2
      ? t(UI_COPY.reservationModal.fields.name.error, locale)
      : null;

  const dateValidation = validateReservationDate(date, config.hours.closedDays);
  const dateError =
    dateValidation === 'required'
      ? t(UI_COPY.reservationModal.fields.date.errorRequired, locale)
      : dateValidation === 'past'
        ? t(UI_COPY.reservationModal.fields.date.errorPast, locale)
        : dateValidation === 'closed'
          ? t(UI_COPY.reservationModal.fields.date.errorClosed, locale)
          : null;

  const slotError = !slot
    ? t(UI_COPY.reservationModal.fields.slot.error, locale)
    : null;

  const guestsError =
    !Number.isFinite(guests) || guests < config.reservation.minGuests
      ? t(UI_COPY.reservationModal.fields.guests.error, locale)
      : null;

  const showNameError = (touched.name || submitted) && Boolean(nameError);
  const showDateError = (touched.date || submitted) && Boolean(dateError);
  const showSlotError = (touched.slot || submitted) && Boolean(slotError);
  const showGuestsError = (touched.guests || submitted) && Boolean(guestsError);

  const isLargeGroup = guests > config.reservation.largeGroupThreshold;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (nameError || dateError || slotError || guestsError) {
      return;
    }

    const whatsappUrl = buildReservationWhatsAppUrl(
      { name, date, slot, guests, notes },
      config,
    );

    // Compatible with standard browsers and Instagram/WhatsApp in-app browsers
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.assign(whatsappUrl);
    }
  };

  const handleGuestsInput = (raw: string) => {
    if (raw === '') {
      setGuests(0);
      return;
    }
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      setGuests(Math.max(0, Math.min(99, parsed)));
    }
  };

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="reservation-modal-title"
      closeLabel={t(UI_COPY.reservationModal.closeAria, locale)}
      scrollMoreLabel={t(UI_COPY.modal.scrollMoreAria, locale)}
      maxWidthClass="max-w-lg"
    >
      <div>
        <div className="sticky top-0 z-10 border-b border-washi/8 bg-basalt/95 px-6 pt-6 pb-4 pr-16 backdrop-blur-md sm:px-8 sm:pt-7 sm:pr-16">
          <p className="text-[10px] font-medium tracking-[0.26em] text-kintsugi uppercase">
            {t(UI_COPY.reservationModal.eyebrow, locale)}
          </p>
          <h2
            id="reservation-modal-title"
            className="mt-1 font-serif text-3xl font-normal text-washi sm:text-4xl"
          >
            {t(UI_COPY.reservationModal.title, locale)}
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8">
          {/* Nome completo */}
          <div>
            <label
              htmlFor="reservation-name"
              className="block text-xs font-medium tracking-[0.14em] text-washi/90 uppercase"
            >
              {t(UI_COPY.reservationModal.fields.name.label, locale)} *
            </label>
            <input
              id="reservation-name"
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              aria-invalid={showNameError ? 'true' : 'false'}
              aria-describedby={showNameError ? 'reservation-name-error' : undefined}
              placeholder={t(
                UI_COPY.reservationModal.fields.name.placeholder,
                locale,
              )}
              className="mt-2 w-full rounded-xl border border-washi/15 bg-slate-dark px-4 py-3 text-sm text-washi placeholder:text-ash/60 focus:border-kintsugi focus:outline-none"
            />
            {showNameError ? (
              <p
                id="reservation-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E07A7A]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{nameError}</span>
              </p>
            ) : null}
          </div>

          {/* Data desejada */}
          <div>
            <label
              htmlFor="reservation-date"
              className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-washi/90 uppercase"
            >
              <Calendar className="h-3.5 w-3.5 text-kintsugi" aria-hidden="true" />
              <span>{t(UI_COPY.reservationModal.fields.date.label, locale)} *</span>
            </label>
            <p id="reservation-date-hint" className="mt-1 text-xs text-ash">
              {t(UI_COPY.reservationModal.fields.date.hint, locale)}
            </p>
            <input
              id="reservation-date"
              name="date"
              type="date"
              required
              min={todayIso}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setTouched((prev) => ({ ...prev, date: true }));
              }}
              onBlur={() => setTouched((prev) => ({ ...prev, date: true }))}
              aria-invalid={showDateError ? 'true' : 'false'}
              aria-describedby={
                showDateError
                  ? 'reservation-date-hint reservation-date-error'
                  : 'reservation-date-hint'
              }
              className="mt-2 w-full rounded-xl border border-washi/15 bg-slate-dark px-4 py-3 text-sm text-washi focus:border-kintsugi focus:outline-none"
            />
            {showDateError ? (
              <p
                id="reservation-date-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E07A7A]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{dateError}</span>
              </p>
            ) : null}
          </div>

          {/* Horário (slots pré-definidos configuráveis) */}
          <fieldset>
            <legend className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-washi/90 uppercase">
              <Clock className="h-3.5 w-3.5 text-kintsugi" aria-hidden="true" />
              <span>{t(UI_COPY.reservationModal.fields.slot.label, locale)} *</span>
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {config.reservation.slots.map((slotOption) => {
                const isSelected = slot === slotOption.label;
                return (
                  <button
                    key={slotOption.id}
                    type="button"
                    onClick={() => {
                      setSlot(slotOption.label);
                      setTouched((prev) => ({ ...prev, slot: true }));
                    }}
                    aria-pressed={isSelected}
                    className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium tracking-[0.06em] transition ${
                      isSelected
                        ? 'border-kintsugi bg-kintsugi/15 text-kintsugi-light'
                        : 'border-washi/12 bg-slate-dark text-washi/80 hover:border-washi/30'
                    }`}
                  >
                    {slotOption.label}
                  </button>
                );
              })}
            </div>
            {showSlotError ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E07A7A]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{slotError}</span>
              </p>
            ) : null}
          </fieldset>

          {/* Quantidade de pessoas (campo numérico simples com controle -/+) */}
          <div>
            <label
              htmlFor="reservation-guests"
              className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-washi/90 uppercase"
            >
              <Users className="h-3.5 w-3.5 text-kintsugi" aria-hidden="true" />
              <span>
                {t(UI_COPY.reservationModal.fields.guests.label, locale)} *
              </span>
            </label>
            <div className="mt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setGuests((prev) => Math.max(config.reservation.minGuests, prev - 1))
                }
                aria-label={t(
                  UI_COPY.reservationModal.fields.guests.decreaseAria,
                  locale,
                )}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-washi/15 bg-slate-dark text-washi transition hover:border-kintsugi/50 hover:text-kintsugi"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>

              <input
                id="reservation-guests"
                name="guests"
                type="number"
                inputMode="numeric"
                min={config.reservation.minGuests}
                max={99}
                required
                value={guests === 0 ? '' : guests}
                onChange={(e) => handleGuestsInput(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, guests: true }))}
                aria-invalid={showGuestsError ? 'true' : 'false'}
                className="h-11 w-full rounded-xl border border-washi/15 bg-slate-dark px-4 text-center text-sm font-medium text-washi focus:border-kintsugi focus:outline-none"
              />

              <button
                type="button"
                onClick={() => setGuests((prev) => Math.min(99, prev + 1))}
                aria-label={t(
                  UI_COPY.reservationModal.fields.guests.increaseAria,
                  locale,
                )}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-washi/15 bg-slate-dark text-washi transition hover:border-kintsugi/50 hover:text-kintsugi"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {showGuestsError ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E07A7A]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{guestsError}</span>
              </p>
            ) : null}

            {isLargeGroup ? (
              <p className="mt-2 flex items-start gap-2 rounded-xl border border-kintsugi/30 bg-kintsugi/8 px-3.5 py-2.5 text-xs leading-relaxed text-kintsugi-light">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {t(
                    UI_COPY.reservationModal.fields.guests.largeGroupNotice,
                    locale,
                  )}
                </span>
              </p>
            ) : null}
          </div>

          {/* Observações (opcional) */}
          <div>
            <label
              htmlFor="reservation-notes"
              className="block text-xs font-medium tracking-[0.14em] text-washi/90 uppercase"
            >
              {t(UI_COPY.reservationModal.fields.notes.label, locale)}
            </label>
            <textarea
              id="reservation-notes"
              name="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t(
                UI_COPY.reservationModal.fields.notes.placeholder,
                locale,
              )}
              className="mt-2 w-full resize-none rounded-xl border border-washi/15 bg-slate-dark px-4 py-3 text-sm text-washi placeholder:text-ash/60 focus:border-kintsugi focus:outline-none"
            />
          </div>

          {/* Aviso explícito de solicitação sujeita à confirmação */}
          <p className="rounded-xl border border-washi/10 bg-sumi/65 px-3.5 py-3 text-xs leading-relaxed text-ash">
            {t(UI_COPY.reservationModal.confirmationNotice, locale)}
          </p>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-kintsugi px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-sumi uppercase transition hover:bg-kintsugi-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.reservationModal.submit, locale)}</span>
          </button>
        </form>
      </div>
    </ModalDialog>
  );
}
