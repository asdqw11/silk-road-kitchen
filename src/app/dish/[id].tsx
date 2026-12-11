import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DishArtwork } from '@/components/dish-artwork';
import { Brand } from '@/constants/brand';
import { formatPrice, menuItems } from '@/data/menu';
import { useBookingStore } from '@/state/booking-store';

export default function DishDetailsScreen() {
  const { startBooking } = useBookingStore();
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = menuItems.find((menuItem) => menuItem.id === id);

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFound}>
          <Text style={styles.title}>Dish not found</Text>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Menu</Text>
        </Pressable>

        <DishArtwork photo={item.photo} size="large" />

        <View style={styles.titleRow}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>
        </View>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.quickFacts}>
          <View style={styles.fact}>
            <Text style={styles.factIcon}>◷</Text>
            <View>
              <Text style={styles.factLabel}>PREPARATION</Text>
              <Text style={styles.factValue}>{item.prepTimeMinutes} min</Text>
            </View>
          </View>
          <View style={styles.factDivider} />
          <View style={styles.fact}>
            <Text style={styles.factIcon}>⚖</Text>
            <View>
              <Text style={styles.factLabel}>SERVING</Text>
              <Text style={styles.factValue}>{item.servingGrams} g</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Ingredients</Text>
        <View style={styles.ingredientList}>
          {item.ingredients.map((ingredient) => (
            <View key={ingredient} style={styles.ingredientChip}>
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            startBooking(item);
            router.push('/booking');
          }}
          style={({ pressed }) => [styles.disabledButton, pressed && styles.pressed]}>
          <Text style={styles.disabledButtonText}>Start booking with this dish</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 20, paddingBottom: 32 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 10, paddingHorizontal: 4, marginBottom: 8 },
  backText: { color: Brand.green, fontSize: 15, fontWeight: '700' },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginTop: 20 },
  title: { flex: 1, color: Brand.ink, fontSize: 25, lineHeight: 31, fontWeight: '800' },
  price: { color: Brand.terracotta, fontSize: 16, fontWeight: '800', marginTop: 5 },
  description: { color: Brand.muted, fontSize: 14, lineHeight: 22, marginTop: 9 },
  quickFacts: { flexDirection: 'row', alignItems: 'center', backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 15, marginTop: 20 },
  fact: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  factIcon: { color: Brand.green, fontSize: 24 },
  factDivider: { width: 1, height: 36, backgroundColor: Brand.border, marginHorizontal: 10 },
  factLabel: { color: Brand.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  factValue: { color: Brand.ink, fontSize: 14, fontWeight: '700', marginTop: 3 },
  sectionTitle: { color: Brand.ink, fontSize: 17, fontWeight: '800', marginTop: 24, marginBottom: 11 },
  ingredientList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ingredientChip: { backgroundColor: Brand.greenSoft, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 8 },
  ingredientText: { color: Brand.green, fontSize: 11, fontWeight: '700' },
  disabledButton: { alignItems: 'center', backgroundColor: Brand.green, borderRadius: 15, padding: 16, marginTop: 28 },
  disabledButtonText: { color: Brand.white, fontSize: 13, fontWeight: '700' },
  pressed: { opacity: 0.78 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
});
