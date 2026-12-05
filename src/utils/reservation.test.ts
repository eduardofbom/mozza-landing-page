import { describe, expect, it } from 'vitest';
import { siteConfig } from '../data/siteConfig';
import {
  buildReservationWhatsAppMessage,
  buildReservationWhatsAppUrl,
  formatDatePtBr,
  getNextOpenIsoDate,
  validateReservationDate,
} from './reservation';

describe('reservation business rules', () => {
  const closedDays = siteConfig.hours.closedDays; // Mon(1), Tue(2), Wed(3)
  // 2026-12-04 is a Friday
  const referenceFriday = new Date(2026, 11, 4);

  it('rejects empty and past dates', () => {
    expect(validateReservationDate('', closedDays, referenceFriday)).toBe('required');
    expect(validateReservationDate('2026-12-03', closedDays, referenceFriday)).toBe('past');
  });

  it('blocks closed days (Monday through Wednesday) using local calendar without UTC drift', () => {
    // 2026-12-07 = Monday, 2026-12-08 = Tuesday, 2026-12-09 = Wednesday
    expect(validateReservationDate('2026-12-07', closedDays, referenceFriday)).toBe('closed');
    expect(validateReservationDate('2026-12-08', closedDays, referenceFriday)).toBe('closed');
    expect(validateReservationDate('2026-12-09', closedDays, referenceFriday)).toBe('closed');
  });

  it('allows open days (Thursday through Sunday)', () => {
    // 2026-12-04 = Fri, 2026-12-05 = Sat, 2026-12-06 = Sun, 2026-12-10 = Thu
    expect(validateReservationDate('2026-12-04', closedDays, referenceFriday)).toBeNull();
    expect(validateReservationDate('2026-12-05', closedDays, referenceFriday)).toBeNull();
    expect(validateReservationDate('2026-12-06', closedDays, referenceFriday)).toBeNull();
    expect(validateReservationDate('2026-12-10', closedDays, referenceFriday)).toBeNull();
  });

  it('finds the next open date when starting on a closed day', () => {
    const monday = new Date(2026, 11, 7);
    expect(getNextOpenIsoDate(closedDays, monday)).toBe('2026-12-10'); // Thursday
  });

  it('formats ISO dates as DD/MM/YYYY', () => {
    expect(formatDatePtBr('2026-12-05')).toBe('05/12/2026');
  });

  it('builds standardized Portuguese WhatsApp reservation message and URL', () => {
    const message = buildReservationWhatsAppMessage(
      {
        name: 'Marina Silva',
        date: '2026-12-05',
        slot: '19:00 – 19:50',
        guests: 4,
        notes: 'Aniversário',
      },
      siteConfig.brandName,
      siteConfig.reservation.largeGroupThreshold,
    );

    expect(message).toBe(
      'Olá! Gostaria de solicitar uma reserva no Mozza Sushi. | Nome: Marina Silva | Data: 05/12/2026 | Horário: 19:00 – 19:50 | Pessoas: 4 | Obs: Aniversário',
    );

    const url = buildReservationWhatsAppUrl(
      {
        name: 'Marina Silva',
        date: '2026-12-05',
        slot: '19:00 – 19:50',
        guests: 4,
        notes: 'Aniversário',
      },
      siteConfig,
    );

    expect(url.startsWith('https://wa.me/557991928390?text=')).toBe(true);
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(message);
  });

  it('adds large-group note when guests exceed threshold (8)', () => {
    const message = buildReservationWhatsAppMessage(
      {
        name: 'Carlos',
        date: '2026-12-06',
        slot: '20:00 – 20:50',
        guests: 10,
        notes: '',
      },
      siteConfig.brandName,
      siteConfig.reservation.largeGroupThreshold,
    );

    expect(message).toContain('Pessoas: 10 (grupo acima de 8 — consulta especial)');
    expect(message).not.toContain('Obs:');
  });
});
