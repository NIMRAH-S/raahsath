import { RidePost } from '../types/ride';

/**
 * Normalizes a Pakistani mobile number into international 923XXXXXXXXX digits.
 * Accepts formats: 03001234567, 0300-1234567, +923001234567, 923001234567, 0300 1234567.
 */
export function normalizePakistaniPhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-()]/g, '');

  if (/^03\d{9}$/.test(cleaned)) {
    return `92${cleaned.slice(1)}`;
  }
  if (/^\+923\d{9}$/.test(cleaned)) {
    return cleaned.slice(1);
  }
  if (/^923\d{9}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export function isValidPakistaniPhone(input: string): boolean {
  return normalizePakistaniPhone(input) !== null;
}

/**
 * Formats a stored Pakistani phone number into readable local format: 03XX-XXXXXXX
 */
export function formatPakistaniPhone(input: string): string {
  const normalized = normalizePakistaniPhone(input);
  if (!normalized) return input;
  const local = `0${normalized.slice(2)}`;
  return `${local.slice(0, 4)}-${local.slice(4)}`;
}

/**
 * Builds a wa.me deep link with a contextual pre-filled message for the ride post.
 */
export function buildWhatsAppUrl(ride: RidePost): string {
  const normalized = normalizePakistaniPhone(ride.whatsapp);
  const target = normalized ?? ride.whatsapp.replace(/\D/g, '');
  const actionLabel =
    ride.type === 'offering'
      ? `your carpool offer from ${ride.origin} to ${ride.destination} at ${formatTime12h(ride.departureTime)}`
      : `your ride request from ${ride.origin} to ${ride.destination} around ${formatTime12h(ride.departureTime)}`;

  const message = `Hi ${ride.studentName}, I saw ${actionLabel} on RaahSaath. Is it still available?`;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

/**
 * Converts 24-hour "HH:MM" into readable 12-hour format (e.g., "8:15 AM").
 */
export function formatTime12h(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function timeToMinutes(time24: string): number {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}
