import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Brand } from '@/constants/brand';
import { BookingStoreProvider } from '@/state/booking-store';

export default function RootLayout() {
  return (
    <BookingStoreProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Brand.cream },
        }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="dish/[id]" />
      </Stack>
    </BookingStoreProvider>
  );
}
