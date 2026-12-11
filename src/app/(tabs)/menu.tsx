import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DishArtwork } from '@/components/dish-artwork';
import { Brand } from '@/constants/brand';
import { formatPrice, menuCategories, menuItems } from '@/data/menu';

export default function MenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchText, setSearchText] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.categoryId === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchText, selectedCategory]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>MADE FOR SHARING</Text>
        <Text style={styles.title}>Our Menu</Text>
        <Text style={styles.subtitle}>Uzbek favorites and Silk Road specialties.</Text>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Search dishes"
            placeholder="Search dishes"
            placeholderTextColor={Brand.muted}
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {searchText.length > 0 && (
            <Pressable accessibilityLabel="Clear search" onPress={() => setSearchText('')}>
              <Text style={styles.clearSearch}>×</Text>
            </Pressable>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
          <CategoryChip
            label="All dishes"
            selected={selectedCategory === 'all'}
            onPress={() => setSelectedCategory('all')}
          />
          {menuCategories.map((category) => (
            <CategoryChip
              key={category.id}
              label={category.name}
              selected={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.sectionLine}>
          <Text style={styles.sectionTitle}>Something delicious</Text>
          <Text style={styles.resultCount}>{filteredItems.length} dishes</Text>
        </View>

        {filteredItems.length > 0 ? (
          <View style={styles.grid}>
            {filteredItems.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={`View ${item.name}, ${formatPrice(item.priceUzs)}`}
                onPress={() => router.push(`/dish/${item.id}`)}
                style={({ pressed }) => [styles.dishCard, pressed && styles.pressed]}>
                <DishArtwork photo={item.photo} />
                <View style={styles.cardBody}>
                  <Text style={styles.dishName}>{item.name}</Text>
                  <Text numberOfLines={2} style={styles.description}>{item.description}</Text>
                  <View style={styles.cardFooter}>
                    <Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>
                    <Text style={styles.cardArrow}>↗</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>⌕</Text>
            <Text style={styles.emptyTitle}>No dishes found</Text>
            <Text style={styles.emptyText}>Try another name or choose a different category.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

type CategoryChipProps = { label: string; selected: boolean; onPress: () => void };

function CategoryChip({ label, selected, onPress }: CategoryChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.categoryChip, selected && styles.categoryChipSelected]}>
      <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, paddingBottom: 30 },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: Brand.ink, fontSize: 31, fontWeight: '800', marginTop: 4 },
  subtitle: { color: Brand.muted, fontSize: 14, marginTop: 5 },
  searchBox: { minHeight: 50, flexDirection: 'row', alignItems: 'center', backgroundColor: Brand.white, borderWidth: 1, borderColor: Brand.border, borderRadius: 15, paddingHorizontal: 13, marginTop: 20 },
  searchIcon: { color: Brand.green, fontSize: 28, marginRight: 9 },
  searchInput: { flex: 1, color: Brand.ink, fontSize: 14, paddingVertical: 10 },
  clearSearch: { color: Brand.muted, fontSize: 24, paddingHorizontal: 5 },
  categories: { gap: 8, paddingVertical: 18 },
  categoryChip: { borderRadius: 99, paddingHorizontal: 16, paddingVertical: 10, backgroundColor: Brand.white, borderWidth: 1, borderColor: Brand.border },
  categoryChipSelected: { backgroundColor: Brand.green, borderColor: Brand.green },
  categoryText: { color: Brand.muted, fontSize: 12, fontWeight: '700' },
  categoryTextSelected: { color: Brand.white },
  sectionLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: Brand.ink, fontSize: 18, fontWeight: '800' },
  resultCount: { color: Brand.muted, fontSize: 11 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  dishCard: { width: '48%', flexGrow: 1, flexBasis: 220, maxWidth: 360, overflow: 'hidden', backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 18 },
  cardBody: { padding: 13 },
  dishName: { color: Brand.ink, fontSize: 15, fontWeight: '800' },
  description: { color: Brand.muted, fontSize: 11, lineHeight: 16, minHeight: 34, marginTop: 5 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  price: { color: Brand.terracotta, fontSize: 13, fontWeight: '800' },
  cardArrow: { color: Brand.green, fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.82 },
  emptyState: { alignItems: 'center', padding: 35, borderRadius: 20, borderWidth: 1, borderColor: Brand.border, backgroundColor: Brand.white, marginTop: 8 },
  emptyEmoji: { color: Brand.green, fontSize: 38 },
  emptyTitle: { color: Brand.ink, fontSize: 17, fontWeight: '800', marginTop: 8 },
  emptyText: { color: Brand.muted, fontSize: 12, textAlign: 'center', marginTop: 5 },
});
