import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';
import { formatPrice } from '@/data/menu';
import { useBookingStore } from '@/state/booking-store';
import { formatBookingDate } from '@/utils/booking';

export default function BookingConfirmationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBookingStore();
  const booking = bookings.find((item) => item.id === id);

  if (!booking) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>Booking not found</Text>
          <Pressable onPress={() => router.replace('/(tabs)/bookings')} style={styles.button}>
            <Text style={styles.buttonText}>View bookings</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.checkCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.eyebrow}>BOOKING CONFIRMED</Text>
        <Text style={styles.title}>We look forward to seeing you</Text>
        <Text style={styles.reference}>{booking.reference}</Text>

        <View style={styles.card}>
          <InfoRow label="Guest" value={booking.guestName} />
          <InfoRow label="Phone" value={booking.guestPhone} />
          <InfoRow label="Date" value={formatBookingDate(booking.date)} />
          <InfoRow label="Time" value={booking.time} />
          <InfoRow label="Guests" value={String(booking.guestCount)} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Pre-order</Text>
          {booking.items.length ? (
            booking.items.map((item) => (
              <InfoRow
                key={item.menuItemId}
                label={`${item.quantity} × ${item.name}`}
                value={formatPrice(item.lineTotalUzs)}
              />
            ))
          ) : (
            <Text style={styles.muted}>No pre-order</Text>
          )}
          <View style={styles.divider} />
          <InfoRow label="Total" value={formatPrice(booking.totalUzs)} bold />
        </View>

        <Text style={styles.disclaimer}>This is a confirmation from the local demo schedule.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/(tabs)/bookings')}
          style={styles.button}>
          <Text style={styles.buttonText}>View my bookings</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.value, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', alignItems: 'stretch', padding: 22, paddingBottom: 36 },
  checkCircle: { width: 66, height: 66, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', borderRadius: 23, backgroundColor: Brand.greenSoft, marginBottom: 14 },
  check: { color: Brand.green, fontSize: 36, fontWeight: '700' },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2, textAlign: 'center' },
  title: { color: Brand.ink, fontSize: 25, lineHeight: 31, fontWeight: '800', textAlign: 'center', marginTop: 6 },
  reference: { color: Brand.green, fontSize: 15, fontWeight: '800', textAlign: 'center', marginTop: 8, marginBottom: 20 },
  card: { backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 16, marginBottom: 11 },
  sectionTitle: { color: Brand.ink, fontSize: 13, fontWeight: '800', marginBottom: 9 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 5 },
  label: { flex: 1, color: Brand.muted, fontSize: 12 },
  value: { flexShrink: 1, color: Brand.ink, fontSize: 12, fontWeight: '700', textAlign: 'right' },
  bold: { color: Brand.ink, fontWeight: '800' },
  muted: { color: Brand.muted, fontSize: 12 },
  divider: { height: 1, backgroundColor: Brand.border, marginVertical: 7 },
  disclaimer: { color: Brand.muted, fontSize: 10, lineHeight: 15, textAlign: 'center', marginTop: 5 },
  button: { alignItems: 'center', backgroundColor: Brand.terracotta, borderRadius: 14, padding: 15, marginTop: 17 },
  buttonText: { color: Brand.white, fontSize: 14, fontWeight: '800' },
});
