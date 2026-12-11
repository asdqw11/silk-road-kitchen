import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DishArtwork } from '@/components/dish-artwork';
import { Brand } from '@/constants/brand';
import { formatPrice, menuItems } from '@/data/menu';
import { useBookingStore } from '@/state/booking-store';
import type { OrderItem } from '@/types/models';

export default function PreOrderScreen() {
  const { draft, updateDraft } = useBookingStore();

  if (!draft) {
    return <MissingDraft onBack={() => router.replace('/booking')} />;
  }

  function changeQuantity(menuItemId: string, change: number) {
    if (!draft) return;
    const selectedItem = menuItems.find((item) => item.id === menuItemId);
    if (!selectedItem) return;

    const existing = draft.items.find((item) => item.menuItemId === menuItemId);
    let nextItems: OrderItem[];
    if (!existing) {
      nextItems = [
        ...draft.items,
        {
          menuItemId,
          name: selectedItem.name,
          unitPriceUzs: selectedItem.priceUzs,
          quantity: 1,
          lineTotalUzs: selectedItem.priceUzs,
        },
      ];
    } else {
      const nextQuantity = existing.quantity + change;
      nextItems =
        nextQuantity < 1
          ? draft.items.filter((item) => item.menuItemId !== menuItemId)
          : draft.items.map((item) =>
              item.menuItemId === menuItemId
                ? {
                    ...item,
                    quantity: nextQuantity,
                    lineTotalUzs: item.unitPriceUzs * nextQuantity,
                  }
                : item
            );
    }
    updateDraft({ items: nextItems });
  }

  const totalUzs = draft.items.reduce((total, item) => total + item.lineTotalUzs, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Booking details</Text>
        </Pressable>
        <Text style={styles.eyebrow}>OPTIONAL</Text>
        <Text style={styles.title}>Pre-order dishes</Text>
        <Text style={styles.subtitle}>Choose dishes for your visit, or skip this step.</Text>

        <View style={styles.menuList}>
          {menuItems.map((menuItem) => {
            const selected = draft.items.find((item) => item.menuItemId === menuItem.id);
            return (
              <View key={menuItem.id} style={styles.menuCard}>
                <View style={styles.artwork}>
                  <DishArtwork photo={menuItem.photo} />
                </View>
                <View style={styles.menuInfo}>
                  <Text style={styles.dishName}>{menuItem.name}</Text>
                  <Text style={styles.price}>{formatPrice(menuItem.priceUzs)}</Text>
                  <Text style={styles.prep}>{menuItem.prepTimeMinutes} min preparation</Text>
                </View>
                {selected ? (
                  <View style={styles.stepper}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Remove one ${menuItem.name}`}
                      onPress={() => changeQuantity(menuItem.id, -1)}
                      style={styles.stepButton}>
                      <Text style={styles.stepButtonText}>−</Text>
                    </Pressable>
                    <Text style={styles.quantity}>{selected.quantity}</Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Add one ${menuItem.name}`}
                      onPress={() => changeQuantity(menuItem.id, 1)}
                      style={styles.stepButton}>
                      <Text style={styles.stepButtonText}>+</Text>
                    </Pressable>
                  </View>
                ) : (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Add ${menuItem.name} to pre-order`}
                    onPress={() => changeQuantity(menuItem.id, 1)}
                    style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add</Text>
                  </Pressable>
                )}
              </View>
            );
          })}
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>PRE-ORDER TOTAL</Text>
          <Text style={styles.total}>{formatPrice(totalUzs)}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/booking/review')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>
            {draft.items.length ? 'Review booking' : 'Skip pre-order'}
          </Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function MissingDraft({ onBack }: { onBack: () => void }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.emptyDraft}>
        <Text style={styles.title}>No booking in progress</Text>
        <Pressable onPress={onBack} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Start booking</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 720, alignSelf: 'center', padding: 20, paddingBottom: 34 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 7, marginBottom: 13 },
  backText: { color: Brand.green, fontSize: 14, fontWeight: '700' },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: Brand.ink, fontSize: 28, fontWeight: '800', marginTop: 4 },
  subtitle: { color: Brand.muted, fontSize: 13, marginTop: 5, marginBottom: 18 },
  menuList: { gap: 10 },
  menuCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 10, backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 16 },
  artwork: { width: 76, height: 76, overflow: 'hidden', borderRadius: 11 },
  menuInfo: { flex: 1 },
  dishName: { color: Brand.ink, fontSize: 12, fontWeight: '800' },
  price: { color: Brand.terracotta, fontSize: 11, fontWeight: '800', marginTop: 4 },
  prep: { color: Brand.muted, fontSize: 9, marginTop: 3 },
  addButton: { minWidth: 54, alignItems: 'center', backgroundColor: Brand.greenSoft, borderRadius: 10, paddingVertical: 9, paddingHorizontal: 10 },
  addButtonText: { color: Brand.green, fontSize: 11, fontWeight: '800' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepButton: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: Brand.greenSoft, borderRadius: 9 },
  stepButtonText: { color: Brand.green, fontSize: 18, fontWeight: '700', lineHeight: 22 },
  quantity: { minWidth: 14, color: Brand.ink, fontSize: 12, fontWeight: '800', textAlign: 'center' },
  totalCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 14, padding: 15, marginTop: 17 },
  totalLabel: { color: Brand.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  total: { color: Brand.ink, fontSize: 17, fontWeight: '800' },
  primaryButton: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Brand.terracotta, borderRadius: 15, paddingHorizontal: 16, marginTop: 18 },
  primaryButtonText: { color: Brand.white, fontSize: 13, fontWeight: '800' },
  arrow: { color: Brand.white, fontSize: 20, marginLeft: 9 },
  pressed: { opacity: 0.8 },
  emptyDraft: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
});
