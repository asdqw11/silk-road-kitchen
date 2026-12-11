import { createContext, useContext, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';

import type { Booking, MenuItem, OrderItem } from '@/types/models';
import { getAvailableTimeSlots, getTodayLocalDate } from '@/data/time-slots';

export type BookingDraft = {
  guestName: string;
  guestPhone: string;
  date: string;
  time: string;
  guestCount: string;
  items: OrderItem[];
};

type BookingStoreValue = {
  bookings: Booking[];
  draft: BookingDraft | null;
  startBooking: (initialItem?: MenuItem) => void;
  updateDraft: (changes: Partial<BookingDraft>) => void;
  clearDraft: () => void;
  confirmBooking: (draft: BookingDraft) => Booking | null;
  cancelBooking: (bookingId: string) => void;
};

const BookingStore = createContext<BookingStoreValue | null>(null);

export function BookingStoreProvider({ children }: PropsWithChildren) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const bookingsRef = useRef<Booking[]>([]);
  const [draft, setDraft] = useState<BookingDraft | null>(null);

  function startBooking(initialItem?: MenuItem) {
    const items: OrderItem[] = initialItem
      ? [
          {
            menuItemId: initialItem.id,
            name: initialItem.name,
            unitPriceUzs: initialItem.priceUzs,
            quantity: 1,
            lineTotalUzs: initialItem.priceUzs,
          },
        ]
      : [];

    setDraft({
      guestName: '',
      guestPhone: '',
      date: getTodayLocalDate(),
      time: '',
      guestCount: '2',
      items,
    });
  }

  function updateDraft(changes: Partial<BookingDraft>) {
    setDraft((currentDraft) => (currentDraft ? { ...currentDraft, ...changes } : currentDraft));
  }

  function confirmBooking(bookingDraft: BookingDraft) {
    const guestCount = Number(bookingDraft.guestCount);
    const availableSlots = getAvailableTimeSlots(bookingDraft.date, bookingsRef.current);
    if (!availableSlots.includes(bookingDraft.time)) return null;
    if (!Number.isInteger(guestCount) || guestCount < 1) return null;

    const nextNumber = bookingsRef.current.length + 1;
    const items = bookingDraft.items.map((item) => ({ ...item }));
    const booking: Booking = {
      id: `booking-${nextNumber}`,
      reference: `SRK-${String(nextNumber).padStart(3, '0')}`,
      guestName: bookingDraft.guestName.trim(),
      guestPhone: bookingDraft.guestPhone.trim(),
      date: bookingDraft.date,
      time: bookingDraft.time,
      guestCount,
      items,
      totalUzs: items.reduce((total, item) => total + item.lineTotalUzs, 0),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };

    const nextBookings = [...bookingsRef.current, booking];
    bookingsRef.current = nextBookings;
    setBookings(nextBookings);
    setDraft(null);
    return booking;
  }

  function cancelBooking(bookingId: string) {
    const nextBookings = bookingsRef.current.map((booking) =>
      booking.id === bookingId && booking.status === 'confirmed'
        ? { ...booking, status: 'cancelled' as const }
        : booking
    );
    bookingsRef.current = nextBookings;
    setBookings(nextBookings);
  }

  const value = useMemo(
    () => ({
      bookings,
      draft,
      startBooking,
      updateDraft,
      clearDraft: () => setDraft(null),
      confirmBooking,
      cancelBooking,
    }),
    [bookings, draft]
  );

  return <BookingStore.Provider value={value}>{children}</BookingStore.Provider>;
}

export function useBookingStore() {
  const value = useContext(BookingStore);
  if (!value) {
    throw new Error('useBookingStore must be used inside BookingStoreProvider');
  }
  return value;
}
