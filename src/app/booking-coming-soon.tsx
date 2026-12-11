import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';

export default function BookingComingSoonScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.icon}>⌑</Text>
        <Text style={styles.title}>Bookings are coming soon</Text>
        <Text style={styles.message}>
          We are preparing a simple way to choose your visit time and pre-order dishes.
        </Text>
        <Pressable onPress={() => router.back()} style={styles.button}>
          <Text style={styles.buttonText}>Back to Home</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  icon: { color: Brand.terracotta, fontSize: 48 },
  title: { color: Brand.ink, fontSize: 23, fontWeight: '800', textAlign: 'center', marginTop: 14 },
  message: { color: Brand.muted, fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 9 },
  button: { backgroundColor: Brand.green, borderRadius: 14, paddingHorizontal: 22, paddingVertical: 14, marginTop: 24 },
  buttonText: { color: Brand.white, fontSize: 14, fontWeight: '700' },
});
