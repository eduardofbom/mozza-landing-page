import type { ReservationFormValues, SiteConfig } from '../types';

export interface CalendarDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

/**
 * Parses an ISO date string (YYYY-MM-DD) strictly in local calendar terms
 * to avoid UTC timezone drift shifting the weekday.
 */
export function parseLocalDate(isoDate: string): CalendarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const dateObj = new Date(year, month - 1, day);
  if (
    dateObj.getFullYear() !== year ||
    dateObj.getMonth() !== month - 1 ||
    dateObj.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDatePtBr(isoDate: string): string {
  const parsed = parseLocalDate(isoDate);
  if (!parsed) return isoDate;
  const dd = String(parsed.day).padStart(2, '0');
  const mm = String(parsed.month).padStart(2, '0');
  return `${dd}/${mm}/${parsed.year}`;
}

export function getWeekdayFromIso(isoDate: string): number | null {
  const parsed = parseLocalDate(isoDate);
  if (!parsed) return null;
  return new Date(parsed.year, parsed.month - 1, parsed.day).getDay();
}

export type DateValidationError = 'required' | 'past' | 'closed' | null;

export function validateReservationDate(
  isoDate: string,
  closedDays: number[],
  today: Date = new Date(),
): DateValidationError {
  if (!isoDate.trim()) return 'required';

  const parsed = parseLocalDate(isoDate);
  if (!parsed) return 'required';

  const todayIso = formatIsoDate(today);
  if (isoDate < todayIso) return 'past';

  const weekday = getWeekdayFromIso(isoDate);
  if (weekday === null) return 'required';
  if (closedDays.includes(weekday)) return 'closed';

  return null;
}

/**
 * Finds the nearest valid open date starting from `today` (inclusive).
 */
export function getNextOpenIsoDate(
  closedDays: number[],
  today: Date = new Date(),
): string {
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  for (let i = 0; i < 14; i += 1) {
    if (!closedDays.includes(cursor.getDay())) {
      return formatIsoDate(cursor);
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return formatIsoDate(today);
}

/**
 * Always builds the pre-filled WhatsApp reservation message in Portuguese
 * (regardless of the UI language) so the restaurant host team receives
 * standardized requests.
 */
export function buildReservationWhatsAppMessage(
  values: ReservationFormValues,
  brandName: string,
  largeGroupThreshold: number,
): string {
  const formattedDate = formatDatePtBr(values.date);
  const trimmedName = values.name.trim();
  const trimmedNotes = values.notes.trim();
  const largeGroupTag =
    values.guests > largeGroupThreshold ? ' (grupo acima de 8 — consulta especial)' : '';

  const parts = [
    `Olá! Gostaria de solicitar uma reserva no ${brandName}.`,
    `Nome: ${trimmedName}`,
    `Data: ${formattedDate}`,
    `Horário: ${values.slot}`,
    `Pessoas: ${values.guests}${largeGroupTag}`,
  ];

  if (trimmedNotes) {
    parts.push(`Obs: ${trimmedNotes}`);
  }

  return parts.join(' | ');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildReservationWhatsAppUrl(
  values: ReservationFormValues,
  config: SiteConfig,
): string {
  const message = buildReservationWhatsAppMessage(
    values,
    config.brandName,
    config.reservation.largeGroupThreshold,
  );
  return buildWhatsAppUrl(config.reservation.whatsappNumber, message);
}
