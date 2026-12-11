import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';
import { formatPrice } from '@/data/menu';
import { getAvailableTimeSlots } from '@/data/time-slots';
import { useBookingStore } from '@/state/booking-store';
import { formatBookingDate, validateBookingDraft } from '@/utils/booking';

export default function BookingReviewScreen() {
  const { bookings, draft, confirmBooking } = useBookingStore();
  const [message, setMessage] = useState('');

  if (!draft) {
    return <MissingDraft />;
  }

  const bookingDraft = draft;
  const totalUzs = bookingDraft.items.reduce((total, item) => total + item.lineTotalUzs, 0);

  function confirm() {
    const availableTimes = getAvailableTimeSlots(bookingDraft.date, bookings);
    const errors = validateBookingDraft(bookingDraft, availableTimes);
    if (Object.keys(errors).length > 0) {
      if (errors.time) {
        router.push({ pathname: '/booking', params: { slotError: '1' } });
      } else {
        setMessage('Please check the booking details before confirming.');
      }
      return;
    }

    const booking = confirmBooking(bookingDraft);
    if (!booking) {
      router.push({ pathname: '/booking', params: { slotError: '1' } });
      return;
    }
    router.replace({ pathname: '/booking/confirmation', params: { id: booking.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Pre-order</Text>
        </Pressable>
        <Text style={styles.eyebrow}>FINAL CHECK</Text>
        <Text style={styles.title}>Review & book</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Guest</Text>
          <Text style={styles.primaryText}>{bookingDraft.guestName}</Text>
          <Text style={styles.secondaryText}>{bookingDraft.guestPhone}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Table request</Text>
          <InfoRow label="Date" value={formatBookingDate(bookingDraft.date)} />
          <InfoRow label="Time" value={bookingDraft.time} />
          <InfoRow label="Guests" value={String(bookingDraft.guestCount)} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Pre-order</Text>
          {bookingDraft.items.length ? (
            bookingDraft.items.map((item) => (
              <InfoRow
                key={item.menuItemId}
                label={`${item.quantity} × ${item.name}`}
                value={formatPrice(item.lineTotalUzs)}
              />
            ))
          ) : (
            <Text style={styles.secondaryText}>No pre-order</Text>
          )}
          <View style={styles.divider} />
          <InfoRow label="Total" value={formatPrice(totalUzs)} bold />
        </View>

        {message ? <Text accessibilityRole="alert" style={styles.error}>{message}</Text> : null}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/booking')}
          style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Edit booking details</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={confirm}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>Confirm booking</Text>
        </Pressable>
        <Text style={styles.disclaimer}>This request uses a local demo schedule, not live table availability.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={styles.infoRow}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

function MissingDraft() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.emptyDraft}>
        <Text style={styles.title}>No booking to review</Text>
        <Pressable onPress={() => router.replace('/booking')} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Start booking</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 20, paddingBottom: 36 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 7, marginBottom: 13 },
  backText: { color: Brand.green, fontSize: 14, fontWeight: '700' },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: Brand.ink, fontSize: 28, fontWeight: '800', marginTop: 4, marginBottom: 16 },
  card: { backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 16, marginBottom: 11 },
  sectionTitle: { color: Brand.ink, fontSize: 13, fontWeight: '800', marginBottom: 10 },
  primaryText: { color: Brand.ink, fontSize: 14, fontWeight: '700' },
  secondaryText: { color: Brand.muted, fontSize: 12, marginTop: 4 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, paddingVertical: 5 },
  rowLabel: { flex: 1, color: Brand.muted, fontSize: 12 },
  rowValue: { flexShrink: 1, color: Brand.ink, fontSize: 12, fontWeight: '700', textAlign: 'right' },
  bold: { color: Brand.ink, fontWeight: '800' },
  divider: { height: 1, backgroundColor: Brand.border, marginVertical: 7 },
  error: { color: '#A63E2D', fontSize: 12, marginBottom: 10 },
  secondaryButton: { alignItems: 'center', borderWidth: 1, borderColor: Brand.green, borderRadius: 14, padding: 14, marginTop: 3 },
  secondaryButtonText: { color: Brand.green, fontSize: 13, fontWeight: '700' },
  primaryButton: { alignItems: 'center', backgroundColor: Brand.terracotta, borderRadius: 14, padding: 15, marginTop: 10 },
  primaryButtonText: { color: Brand.white, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.8 },
  disclaimer: { color: Brand.muted, fontSize: 10, textAlign: 'center', lineHeight: 15, marginTop: 13 },
  emptyDraft: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
});
