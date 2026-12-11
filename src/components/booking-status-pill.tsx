import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/brand';
import type { BookingStatus } from '@/types/models';

export function BookingStatusPill({ status }: { status: BookingStatus }) {
  const cancelled = status === 'cancelled';
  const label = status === 'cancelled' ? 'Cancelled' : status === 'requested' ? 'Requested' : 'Confirmed';

  return (
    <View style={[styles.pill, cancelled && styles.cancelledPill]}>
      <Text style={[styles.text, cancelled && styles.cancelledText]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { backgroundColor: Brand.greenSoft, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 5 },
  text: { color: Brand.green, fontSize: 9, fontWeight: '800' },
  cancelledPill: { backgroundColor: '#F4E2DD' },
  cancelledText: { color: '#9C4935' },
});
