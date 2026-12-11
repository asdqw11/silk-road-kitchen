import type { MenuCategory, MenuItem } from '@/types/models';

export const menuCategories: MenuCategory[] = [
  { id: 'plov', name: 'Plov' },
  { id: 'salads', name: 'Salads' },
  { id: 'drinks', name: 'Drinks' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'samarkand-plov',
    categoryId: 'plov',
    name: 'Samarkand Plov',
    description:
      'A slow-cooked regional plov layered with fragrant rice, tender beef, and golden carrots.',
    photo: { emoji: '🍚', backgroundColor: '#F1DAB0' },
    priceUzs: 45000,
    servingGrams: 400,
    ingredients: ['Rice', 'Beef', 'Carrot', 'Chickpeas', 'Cumin'],
    prepTimeMinutes: 60,
  },
  {
    id: 'silk-road-plov',
    categoryId: 'plov',
    name: 'Silk Road Plov',
    description:
      'A house recipe with lamb, sweet raisins, chickpeas, and aromatic spices.',
    photo: { emoji: '🥘', backgroundColor: '#EBC78E' },
    priceUzs: 52000,
    servingGrams: 420,
    ingredients: ['Rice', 'Lamb', 'Carrot', 'Raisins', 'Chickpeas'],
    prepTimeMinutes: 65,
  },
  {
    id: 'achichuk',
    categoryId: 'salads',
    name: 'Achichuk Salad',
    description:
      'A refreshing Uzbek salad of finely sliced tomatoes, onion, and fresh basil.',
    photo: { emoji: '🥗', backgroundColor: '#D8E7C5' },
    priceUzs: 18000,
    servingGrams: 180,
    ingredients: ['Tomato', 'Red onion', 'Basil', 'Black pepper'],
    prepTimeMinutes: 10,
  },
  {
    id: 'silk-garden-salad',
    categoryId: 'salads',
    name: 'Silk Garden Salad',
    description:
      'Crisp garden greens with cucumber, herbs, and a light yogurt dressing.',
    photo: { emoji: '🥒', backgroundColor: '#CDE1C2' },
    priceUzs: 24000,
    servingGrams: 220,
    ingredients: ['Cucumber', 'Lettuce', 'Dill', 'Parsley', 'Yogurt'],
    prepTimeMinutes: 12,
  },
  {
    id: 'green-tea',
    categoryId: 'drinks',
    name: 'Green Tea',
    description: 'Freshly brewed green tea, traditionally served in a small pot.',
    photo: { emoji: '🍵', backgroundColor: '#DDE8C8' },
    priceUzs: 10000,
    servingGrams: 300,
    ingredients: ['Green tea', 'Water'],
    prepTimeMinutes: 5,
  },
  {
    id: 'spiced-tea',
    categoryId: 'drinks',
    name: 'Silk Road Spiced Tea',
    description: 'A warming black tea infused with cardamom and a hint of lemon.',
    photo: { emoji: '🫖', backgroundColor: '#EAD7B5' },
    priceUzs: 14000,
    servingGrams: 300,
    ingredients: ['Black tea', 'Cardamom', 'Lemon', 'Water'],
    prepTimeMinutes: 7,
  },
];

export function formatPrice(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}
