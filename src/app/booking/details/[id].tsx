import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';
import { BookingStatusPill } from '@/components/booking-status-pill';
import { formatPrice } from '@/data/menu';
import { useBookingStore } from '@/state/booking-store';
import { formatBookingDate } from '@/utils/booking';

export default function BookingDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings, cancelBooking } = useBookingStore();
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const booking = bookings.find((item) => item.id === id);

  if (!booking) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.title}>Booking not found</Text>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  function confirmCancellation() {
    if (!booking) return;
    cancelBooking(booking.id);
    setShowCancelDialog(false);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Bookings</Text>
        </Pressable>
        <View style={styles.heading}>
          <View>
            <Text style={styles.eyebrow}>BOOKING DETAILS</Text>
            <Text style={styles.title}>{booking.reference}</Text>
          </View>
          <BookingStatusPill status={booking.status} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Guest</Text>
          <InfoRow label="Name" value={booking.guestName} />
          <InfoRow label="Phone" value={booking.guestPhone} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Table request</Text>
          <InfoRow label="Date" value={formatBookingDate(booking.date)} />
          <InfoRow label="Time" value={booking.time} />
          <InfoRow label="Guests" value={String(booking.guestCount)} />
          <Text style={styles.localNote}>Local schedule only; no physical table is assigned.</Text>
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

        {booking.status === 'confirmed' && (
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowCancelDialog(true)}
            style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancel booking</Text>
          </Pressable>
        )}
      </ScrollView>

      <Modal
        transparent
        animationType="fade"
        visible={showCancelDialog}
        onRequestClose={() => setShowCancelDialog(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Cancel this booking?</Text>
            <Text style={styles.dialogText}>
              The booking will stay in your list as cancelled, and this time will be available again.
            </Text>
            <View style={styles.dialogActions}>
              <Pressable onPress={() => setShowCancelDialog(false)} style={styles.keepButton}>
                <Text style={styles.keepText}>Keep booking</Text>
              </Pressable>
              <Pressable onPress={confirmCancellation} style={styles.confirmCancelButton}>
                <Text style={styles.confirmCancelText}>Cancel booking</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 20, paddingBottom: 34 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 7, marginBottom: 14 },
  backText: { color: Brand.green, fontSize: 14, fontWeight: '700' },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 16 },
  eyebrow: { color: Brand.terracotta, fontSize: 9, fontWeight: '800', letterSpacing: 1.7 },
  title: { color: Brand.ink, fontSize: 25, fontWeight: '800', marginTop: 4 },
  card: { backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 16, marginBottom: 11 },
  sectionTitle: { color: Brand.ink, fontSize: 13, fontWeight: '800', marginBottom: 9 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 5 },
  label: { flex: 1, color: Brand.muted, fontSize: 12 },
  value: { flexShrink: 1, color: Brand.ink, fontSize: 12, fontWeight: '700', textAlign: 'right' },
  bold: { color: Brand.ink, fontWeight: '800' },
  muted: { color: Brand.muted, fontSize: 12 },
  localNote: { color: Brand.muted, fontSize: 10, lineHeight: 15, marginTop: 10 },
  divider: { height: 1, backgroundColor: Brand.border, marginVertical: 7 },
  cancelButton: { alignItems: 'center', borderWidth: 1, borderColor: '#B04F3A', borderRadius: 14, padding: 14, marginTop: 5 },
  cancelButtonText: { color: '#9F412F', fontSize: 13, fontWeight: '800' },
  modalBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: 'rgba(18, 31, 25, 0.48)' },
  dialog: { width: '100%', maxWidth: 420, backgroundColor: Brand.white, borderRadius: 20, padding: 21 },
  dialogTitle: { color: Brand.ink, fontSize: 18, fontWeight: '800' },
  dialogText: { color: Brand.muted, fontSize: 13, lineHeight: 19, marginTop: 8 },
  dialogActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 9, marginTop: 20 },
  keepButton: { borderWidth: 1, borderColor: Brand.border, borderRadius: 11, paddingHorizontal: 12, paddingVertical: 11 },
  keepText: { color: Brand.ink, fontSize: 11, fontWeight: '700' },
  confirmCancelButton: { backgroundColor: '#A94A35', borderRadius: 11, paddingHorizontal: 12, paddingVertical: 11 },
  confirmCancelText: { color: Brand.white, fontSize: 11, fontWeight: '800' },
});
