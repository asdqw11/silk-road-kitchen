import type { BookingDraft } from '@/state/booking-store';
import { getTodayLocalDate } from '@/data/time-slots';

export type BookingFieldErrors = Partial<Record<'guestName' | 'guestPhone' | 'date' | 'time' | 'guestCount', string>>;

export function isValidDateString(dateText: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return false;
  const [year, month, day] = dateText.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return false;
  }
  return dateText >= getTodayLocalDate();
}

export function validateBookingDraft(draft: BookingDraft, availableTimes: string[]) {
  const errors: BookingFieldErrors = {};

  if (!draft.guestName.trim()) errors.guestName = 'Enter the guest name.';

  const phone = draft.guestPhone.trim();
  if (!phone) {
    errors.guestPhone = 'Enter a phone number.';
  } else if (!/^\+?[0-9\s()-]+$/.test(phone) || !/\d/.test(phone)) {
    errors.guestPhone = 'Use digits and common phone formatting.';
  }

  if (!draft.date) {
    errors.date = 'Choose a date.';
  } else if (!isValidDateString(draft.date)) {
    errors.date = 'Enter a valid date today or later (YYYY-MM-DD).';
  }

  if (!draft.time) {
    errors.time = 'Choose an available time.';
  } else if (!availableTimes.includes(draft.time)) {
    errors.time = 'That time is no longer available. Choose another time.';
  }

  const guestCount = Number(draft.guestCount);
  if (!Number.isInteger(guestCount) || guestCount < 1) {
    errors.guestCount = 'Enter a whole number of guests greater than zero.';
  }

  return errors;
}

export function formatBookingDate(dateText: string) {
  const [year, month, day] = dateText.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getDateChoices(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + index);
    const value = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

    return {
      value,
      label: index === 0 ? 'Today' : date.toLocaleDateString(undefined, { weekday: 'short' }),
      subLabel: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    };
  });
}
