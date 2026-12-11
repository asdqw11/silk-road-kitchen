export type MenuCategory = {
  id: string;
  name: string;
};

export type DishPhoto = {
  emoji: string;
  backgroundColor: string;
};

export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  photo: DishPhoto;
  priceUzs: number;
  servingGrams: number;
  ingredients: string[];
  prepTimeMinutes: number;
};

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type OrderItem = {
  menuItemId: string;
  name: string;
  unitPriceUzs: number;
  quantity: number;
  lineTotalUzs: number;
};

export type PreOrder = {
  items: OrderItem[];
  totalUzs: number;
};

export type Booking = {
  id: string;
  reference: string;
  guestName: string;
  guestPhone: string;
  date: string;
  time: string;
  guestCount: number;
  items: OrderItem[];
  totalUzs: number;
  createdAt: string;
  status: BookingStatus;
};
