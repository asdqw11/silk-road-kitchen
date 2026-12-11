import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';
import { useBookingStore } from '@/state/booking-store';

export default function HomeScreen() {
  const { startBooking } = useBookingStore();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topLine}>
          <View>
            <Text style={styles.eyebrow}>WELCOME TO</Text>
            <Text style={styles.brand}>Silk Road Kitchen</Text>
          </View>
          <Text style={styles.mark}>SR</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroArtwork}>
            <Text style={styles.heroEmoji}>🍽️</Text>
            <Text style={styles.heroCaption}>A TASTE OF THE SILK ROAD</Text>
          </View>
          <Text style={styles.heroTitle}>Tradition, served warm.</Text>
          <Text style={styles.heroDescription}>
            Gather around for Uzbek favorites and flavors from along the Silk Road.
          </Text>
        </View>

        <View style={styles.hoursCard}>
          <View style={styles.hoursIcon}>
            <Text style={styles.clock}>◷</Text>
          </View>
          <View>
            <Text style={styles.cardLabel}>OPEN DAILY</Text>
            <Text style={styles.hours}>11:00 — 23:00</Text>
          </View>
          <View style={styles.openPill}>
            <Text style={styles.openText}>EVERY DAY</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate('/menu')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>View menu</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            startBooking();
            router.push('/booking');
          }}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>Book a table</Text>
        </Pressable>

        <Text style={styles.footerNote}>Good food. Good company. A journey worth sharing.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 22, paddingBottom: 34 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2.2 },
  brand: { color: Brand.ink, fontSize: 25, fontWeight: '800', marginTop: 3 },
  mark: { color: Brand.green, fontSize: 17, fontWeight: '800', borderWidth: 1, borderColor: Brand.border, padding: 10, borderRadius: 14 },
  hero: { backgroundColor: Brand.green, borderRadius: 25, overflow: 'hidden', padding: 22 },
  heroArtwork: { height: 175, borderRadius: 18, backgroundColor: '#D8C39D', alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 90 },
  heroCaption: { position: 'absolute', bottom: 12, color: Brand.ink, fontSize: 9, fontWeight: '800', letterSpacing: 1.7 },
  heroTitle: { color: Brand.white, fontSize: 25, fontWeight: '800', marginTop: 20 },
  heroDescription: { color: '#E5EAE3', fontSize: 14, lineHeight: 21, marginTop: 7 },
  hoursCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Brand.white, borderRadius: 18, padding: 16, marginTop: 18, borderWidth: 1, borderColor: Brand.border },
  hoursIcon: { width: 42, height: 42, backgroundColor: Brand.greenSoft, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  clock: { color: Brand.green, fontSize: 27, lineHeight: 30 },
  cardLabel: { color: Brand.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  hours: { color: Brand.ink, fontSize: 17, fontWeight: '700', marginTop: 3 },
  openPill: { backgroundColor: '#EDF4E9', borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6, marginLeft: 'auto' },
  openText: { color: Brand.green, fontSize: 8, fontWeight: '800', letterSpacing: 0.7 },
  primaryButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Brand.terracotta, minHeight: 54, borderRadius: 16, marginTop: 20 },
  primaryButtonText: { color: Brand.white, fontSize: 16, fontWeight: '700' },
  buttonArrow: { color: Brand.white, fontSize: 21, marginLeft: 10 },
  secondaryButton: { alignItems: 'center', justifyContent: 'center', minHeight: 52, borderRadius: 16, borderWidth: 1, borderColor: Brand.green, marginTop: 10 },
  secondaryButtonText: { color: Brand.green, fontSize: 15, fontWeight: '700' },
  pressed: { opacity: 0.78 },
  footerNote: { textAlign: 'center', color: Brand.muted, fontSize: 11, marginTop: 20 },
});
