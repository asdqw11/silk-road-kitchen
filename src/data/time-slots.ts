import type { Booking } from '@/types/models';

export const localTimeSlots = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30'] as const;

export function getTodayLocalDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getAvailableTimeSlots(date: string, bookings: Booking[]): string[] {
  const occupiedTimes = new Set(
    bookings
      .filter((booking) => booking.date === date && booking.status === 'confirmed')
      .map((booking) => booking.time)
  );

  return localTimeSlots.filter((time) => !occupiedTimes.has(time));
}
