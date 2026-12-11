import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';
import { BookingStatusPill } from '@/components/booking-status-pill';
import { formatPrice } from '@/data/menu';
import { useBookingStore } from '@/state/booking-store';
import { formatBookingDate } from '@/utils/booking';

export default function BookingsScreen() {
  const { bookings } = useBookingStore();
  const sortedBookings = [...bookings].reverse();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>YOUR VISITS</Text>
        <Text style={styles.title}>Bookings</Text>
        {sortedBookings.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>▣</Text>
            </View>
            <Text style={styles.cardTitle}>Your table is waiting</Text>
            <Text style={styles.cardText}>Bookings you make will appear here.</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate('/menu')}
              style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
              <Text style={styles.buttonText}>Explore the menu</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.bookingList}>
            {sortedBookings.map((booking) => (
              <Pressable
                key={booking.id}
                accessibilityRole="button"
                accessibilityLabel={`Booking ${booking.reference}, ${booking.status}`}
                onPress={() =>
                  router.push({ pathname: '/booking/details/[id]', params: { id: booking.id } })
                }
                style={({ pressed }) => [styles.bookingCard, pressed && styles.pressed]}>
                <View style={styles.bookingTop}>
                  <Text style={styles.reference}>{booking.reference}</Text>
                  <BookingStatusPill status={booking.status} />
                </View>
                <Text style={styles.bookingDate}>{formatBookingDate(booking.date)} · {booking.time}</Text>
                <View style={styles.bookingBottom}>
                  <Text style={styles.guests}>{booking.guestCount} guests</Text>
                  <Text style={styles.total}>{formatPrice(booking.totalUzs)}</Text>
                </View>
                <Text style={styles.viewDetails}>View details  →</Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 22, paddingBottom: 32 },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: Brand.ink, fontSize: 31, fontWeight: '800', marginTop: 4, marginBottom: 18 },
  emptyCard: { alignItems: 'center', backgroundColor: Brand.white, borderWidth: 1, borderColor: Brand.border, borderRadius: 22, padding: 24, marginTop: 8 },
  iconCircle: { width: 72, height: 72, borderRadius: 24, backgroundColor: Brand.greenSoft, alignItems: 'center', justifyContent: 'center' },
  icon: { color: Brand.green, fontSize: 31 },
  cardTitle: { color: Brand.ink, fontSize: 19, fontWeight: '800', marginTop: 18 },
  cardText: { color: Brand.muted, fontSize: 13, textAlign: 'center', marginTop: 7 },
  button: { backgroundColor: Brand.green, borderRadius: 14, paddingHorizontal: 20, paddingVertical: 13, marginTop: 20 },
  buttonText: { color: Brand.white, fontSize: 13, fontWeight: '700' },
  bookingList: { gap: 11 },
  bookingCard: { backgroundColor: Brand.white, borderWidth: 1, borderColor: Brand.border, borderRadius: 17, padding: 15 },
  bookingTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reference: { color: Brand.ink, fontSize: 13, fontWeight: '800' },
  bookingDate: { color: Brand.ink, fontSize: 13, fontWeight: '700', marginTop: 12 },
  bookingBottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  guests: { color: Brand.muted, fontSize: 11 },
  total: { color: Brand.terracotta, fontSize: 12, fontWeight: '800' },
  viewDetails: { color: Brand.green, fontSize: 10, fontWeight: '700', alignSelf: 'flex-end', marginTop: 12 },
  pressed: { opacity: 0.8 },
});
