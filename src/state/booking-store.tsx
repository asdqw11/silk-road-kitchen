import { createContext, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';

import type { Booking } from '@/types/models';

type BookingStoreValue = {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
};

const BookingStore = createContext<BookingStoreValue | null>(null);

export function BookingStoreProvider({ children }: PropsWithChildren) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const value = useMemo(
    () => ({
      bookings,
      addBooking: (booking: Booking) => {
        setBookings((currentBookings) => [...currentBookings, booking]);
      },
    }),
    [bookings]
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
