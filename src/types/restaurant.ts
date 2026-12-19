export type Language = 'ar' | 'en' | 'fr' | 'ru';

export type ThemeMode = 'dark' | 'light';

export type PageRoute = 'home' | 'menu' | 'reserve' | 'about' | 'contact' | 'admin';

export type ServiceMode = 'dine_in' | 'curbside' | 'delivery';

export type SeatingZone = 'main_hall' | 'cafe_view' | 'family' | 'quiet_work';

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export type OrderStatus = 'new' | 'preparing' | 'completed';

export type StoreStatusOverride = 'auto' | 'open' | 'closed';

export type MenuCategoryId =
  | 'all'
  | 'breakfast'
  | 'grills'
  | 'pizza'
  | 'pasta'
  | 'mains'
  | 'sandwiches'
  | 'cafe';

export interface LocalizedText {
  ar: string;
  en: string;
  fr?: string;
  ru?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: LocalizedText;
}

export interface DishOption {
  id: string;
  label: LocalizedText;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  priceEgp: number;
  isPriceFrom?: boolean;
  isSignature?: boolean;
  isSoldOut?: boolean;
  isCustom?: boolean;
  prepMinutes?: number;
  calories?: number;
  image?: string;
  sizes?: DishOption[];
  extras?: DishOption[];
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  selectedSize?: DishOption;
  selectedExtras: DishOption[];
  unitPrice: number;
  kitchenNote: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  code: string;
  customerName: string;
  phone: string;
  serviceMode: ServiceMode;
  note: string;
  itemsSummary: string;
  totalEgp: number;
  status: OrderStatus;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: LocalizedText;
  rating: number;
  dateLabel: LocalizedText;
  comment: string;
  serviceTag?: LocalizedText;
  isUserSubmitted?: boolean;
}

export interface BusynessSlot {
  hourLabel: LocalizedText;
  level: number;
  note: LocalizedText;
  isCurrent?: boolean;
}

export interface ReservationRecord {
  id: string;
  code: string;
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  zone: SeatingZone;
  note: string;
  status?: ReservationStatus;
  createdAt: string;
}

export interface OrderFormState {
  customerName: string;
  phone: string;
  serviceMode: ServiceMode;
  note: string;
}

export interface InquiryFormState {
  name: string;
  phone: string;
  topic: 'events' | 'feedback' | 'general';
  message: string;
}

export interface StoreSettings {
  adminPin: string;
  statusOverride: StoreStatusOverride;
  announcement: string;
  whatsappNumber: string;
  soundEnabled: boolean;
}
