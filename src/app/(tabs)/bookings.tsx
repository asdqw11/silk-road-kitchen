import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { Brand } from '@/constants/brand';

export default function BookingsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>YOUR VISITS</Text>
        <Text style={styles.title}>Bookings</Text>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>▣</Text>
          </View>
          <Text style={styles.cardTitle}>Your table is waiting</Text>
          <Text style={styles.cardText}>
            Bookings you make will appear here. Table booking is coming soon.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate('/menu')}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>Explore the menu</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 22 },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: Brand.ink, fontSize: 31, fontWeight: '800', marginTop: 4 },
  card: { alignItems: 'center', backgroundColor: Brand.white, borderWidth: 1, borderColor: Brand.border, borderRadius: 22, padding: 24, marginTop: 28 },
  iconCircle: { width: 72, height: 72, borderRadius: 24, backgroundColor: Brand.greenSoft, alignItems: 'center', justifyContent: 'center' },
  icon: { color: Brand.green, fontSize: 31 },
  cardTitle: { color: Brand.ink, fontSize: 19, fontWeight: '800', marginTop: 18 },
  cardText: { color: Brand.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 7 },
  button: { backgroundColor: Brand.green, borderRadius: 14, paddingHorizontal: 20, paddingVertical: 13, marginTop: 20 },
  buttonText: { color: Brand.white, fontSize: 13, fontWeight: '700' },
  pressed: { opacity: 0.78 },
});
