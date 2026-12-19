import type {
  CartItem,
  DishOption,
  Language,
  MenuCategoryId,
  MenuItem,
  OrderFormState,
  OrderRecord,
  ReservationRecord,
  ReviewItem,
  SeatingZone,
  ServiceMode,
  StoreStatusOverride,
} from '../types/restaurant';
import { SERVICE_LABELS, ZONE_LABELS, tText } from '../data/i18n';

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategoryId,
  searchQuery: string,
  signatureOnly = false,
): MenuItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    if (signatureOnly && !item.isSignature) return false;
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.ar.toLowerCase().includes(normalizedQuery) ||
      item.name.en.toLowerCase().includes(normalizedQuery) ||
      (item.name.fr?.toLowerCase().includes(normalizedQuery) ?? false) ||
      (item.name.ru?.toLowerCase().includes(normalizedQuery) ?? false) ||
      item.description.ar.toLowerCase().includes(normalizedQuery) ||
      item.description.en.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function calculateConfiguredUnitPrice(
  item: MenuItem,
  selectedSize?: DishOption,
  selectedExtras: DishOption[] = [],
): number {
  const sizeDelta = selectedSize ? selectedSize.priceDelta : 0;
  const extrasSum = selectedExtras.reduce((sum, extra) => sum + extra.priceDelta, 0);
  return item.priceEgp + sizeDelta + extrasSum;
}

export function buildCartKey(
  itemId: string,
  selectedSize?: DishOption,
  selectedExtras: DishOption[] = [],
  kitchenNote = '',
): string {
  const extrasPart = selectedExtras
    .map((e) => e.id)
    .sort()
    .join(',');
  return `${itemId}|${selectedSize?.id ?? 'std'}|${extrasPart}|${kitchenNote.trim().toLowerCase()}`;
}

export function addConfiguredItemToCart(
  cart: CartItem[],
  item: MenuItem,
  selectedSize?: DishOption,
  selectedExtras: DishOption[] = [],
  kitchenNote = '',
  quantity = 1,
): CartItem[] {
  const resolvedSize = selectedSize ?? item.sizes?.[0];
  const cartKey = buildCartKey(item.id, resolvedSize, selectedExtras, kitchenNote);
  const unitPrice = calculateConfiguredUnitPrice(item, resolvedSize, selectedExtras);
  const existing = cart.find((entry) => entry.cartKey === cartKey);

  if (existing) {
    return cart.map((entry) =>
      entry.cartKey === cartKey
        ? { ...entry, quantity: entry.quantity + quantity }
        : entry,
    );
  }
  return [
    ...cart,
    {
      cartKey,
      item,
      selectedSize: resolvedSize,
      selectedExtras,
      unitPrice,
      kitchenNote: kitchenNote.trim(),
      quantity,
    },
  ];
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, entry) => sum + entry.quantity, 0);
}

export function getDeliveryFee(serviceMode: ServiceMode): number {
  return serviceMode === 'delivery' ? 25 : 0;
}

export function calculateOrderTotals(cart: CartItem[], serviceMode: ServiceMode) {
  const subtotal = cart.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
  const deliveryFee = subtotal > 0 ? getDeliveryFee(serviceMode) : 0;
  return {
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  };
}

export function updateCartItemQuantity(
  cart: CartItem[],
  cartKey: string,
  delta: number,
): CartItem[] {
  return cart
    .map((entry) =>
      entry.cartKey === cartKey
        ? { ...entry, quantity: entry.quantity + delta }
        : entry,
    )
    .filter((entry) => entry.quantity > 0);
}

export function validateOrderForm(form: OrderFormState, lang: Language): string | null {
  if (form.customerName.trim().length < 2) {
    if (lang === 'ar') return 'يرجى إدخال الاسم بالكامل.';
    if (lang === 'fr') return 'Veuillez saisir votre nom complet.';
    if (lang === 'ru') return 'Пожалуйста, введите ваше имя.';
    return 'Please enter your full name.';
  }
  const digitsOnly = form.phone.replace(/\D/g, '');
  if (digitsOnly.length < 9) {
    if (lang === 'ar') return 'يرجى إدخال رقم هاتف صحيح للتواصل.';
    if (lang === 'fr') return 'Veuillez saisir un numéro valide.';
    if (lang === 'ru') return 'Введите корректный номер телефона.';
    return 'Please enter a valid phone number.';
  }
  if (form.serviceMode === 'delivery' && form.note.trim().length < 4) {
    if (lang === 'ar') return 'يرجى كتابة العنوان داخل العريش للتوصيل.';
    if (lang === 'fr') return 'Veuillez indiquer votre adresse à El-Arich.';
    if (lang === 'ru') return 'Укажите адрес доставки в Эль-Арише.';
    return 'Please include your delivery address in Al Arish.';
  }
  return null;
}

export function buildOrderRecord(
  cart: CartItem[],
  form: OrderFormState,
  seed = Date.now(),
): OrderRecord {
  const totals = calculateOrderTotals(cart, form.serviceMode);
  const codeNum = Math.abs(Math.floor(seed)) % 9000 + 1000;
  const itemsSummary = cart
    .map((entry) => {
      const size = entry.selectedSize ? ` (${entry.selectedSize.label.ar})` : '';
      return `${entry.quantity}× ${entry.item.name.ar}${size}`;
    })
    .join('، ');
  return {
    id: `ord-${seed}`,
    code: `ORD-${codeNum}`,
    customerName: form.customerName.trim(),
    phone: form.phone.trim(),
    serviceMode: form.serviceMode,
    note: form.note.trim(),
    itemsSummary,
    totalEgp: totals.total,
    status: 'new',
    createdAt: new Date(seed).toISOString(),
  };
}

export function buildWhatsAppOrderText(
  cart: CartItem[],
  form: OrderFormState,
  lang: Language,
): string {
  const totals = calculateOrderTotals(cart, form.serviceMode);
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  const lines = cart.map((entry) => {
    const sizeText = entry.selectedSize ? ` (${tText(entry.selectedSize.label, lang)})` : '';
    const extrasText =
      entry.selectedExtras.length > 0
        ? ` + ${entry.selectedExtras.map((e) => tText(e.label, lang)).join(', ')}`
        : '';
    const noteText = entry.kitchenNote ? ` [${entry.kitchenNote}]` : '';
    return `• ${entry.quantity}× ${tText(entry.item.name, lang)}${sizeText}${extrasText}${noteText} — ${entry.unitPrice * entry.quantity} ${currency}`;
  });

  if (lang === 'ar') {
    return [
      'طلب جديد من موقع مطعم وكافيه التوليب:',
      ...lines,
      `نوع الطلب: ${SERVICE_LABELS[form.serviceMode].ar}`,
      totals.deliveryFee > 0 ? `رسوم التوصيل: ${totals.deliveryFee} ج.م` : null,
      `الإجمالي التقديري: ${totals.total} ج.م`,
      `الاسم: ${form.customerName.trim()}`,
      `الهاتف: ${form.phone.trim()}`,
      form.note.trim() ? `ملاحظة / العنوان: ${form.note.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    'New order from Al Tulip Arish:',
    ...lines,
    `Service: ${SERVICE_LABELS[form.serviceMode][lang]}`,
    totals.deliveryFee > 0 ? `Delivery fee: ${totals.deliveryFee} EGP` : null,
    `Estimated total: ${totals.total} EGP`,
    `Name: ${form.customerName.trim()}`,
    `Phone: ${form.phone.trim()}`,
    form.note.trim() ? `Note / Address: ${form.note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export function validateReservationInput(
  guestName: string,
  phone: string,
  date: string,
  timeSlot: string,
  guests: number,
  lang: Language,
): string | null {
  if (guestName.trim().length < 2) {
    if (lang === 'ar') return 'يرجى إدخال اسم صاحب الحجز.';
    if (lang === 'fr') return 'Veuillez saisir le nom du client.';
    if (lang === 'ru') return 'Введите имя гостя.';
    return 'Please enter the guest name.';
  }
  if (phone.replace(/\D/g, '').length < 9) {
    if (lang === 'ar') return 'يرجى إدخال رقم هاتف مصري صحيح.';
    if (lang === 'fr') return 'Veuillez saisir un numéro valide.';
    if (lang === 'ru') return 'Введите корректный номер телефона.';
    return 'Please enter a valid phone number.';
  }
  if (!date.trim()) {
    return lang === 'ar' ? 'يرجى اختيار تاريخ الحجز.' : 'Please choose a reservation date.';
  }
  if (!timeSlot.trim()) {
    return lang === 'ar' ? 'يرجى اختيار وقت الحضور.' : 'Please select a time slot.';
  }
  if (guests < 1 || guests > 20) {
    return lang === 'ar' ? 'عدد الضيوف يجب أن يكون بين 1 و20.' : 'Party size must be between 1 and 20.';
  }
  return null;
}

export function generateReservationCode(seed = Date.now()): string {
  const num = Math.abs(Math.floor(seed)) % 9000 + 1000;
  return `TLP-${num}`;
}

export function buildWhatsAppReservationText(
  record: ReservationRecord,
  lang: Language,
): string {
  const zone: SeatingZone = record.zone;
  if (lang === 'ar') {
    return [
      `تأكيد حجز طاولة — كود: ${record.code}`,
      `الاسم: ${record.guestName}`,
      `الهاتف: ${record.phone}`,
      `التاريخ: ${record.date}`,
      `الوقت: ${record.timeSlot}`,
      `عدد الضيوف: ${record.guests}`,
      `المنطقة: ${ZONE_LABELS[zone].ar}`,
      record.note ? `ملاحظات: ${record.note}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }
  return [
    `Table Reservation — Code: ${record.code}`,
    `Name: ${record.guestName}`,
    `Phone: ${record.phone}`,
    `Date: ${record.date}`,
    `Time: ${record.timeSlot}`,
    `Guests: ${record.guests}`,
    `Area: ${ZONE_LABELS[zone][lang]}`,
    record.note ? `Notes: ${record.note}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export function validateReviewInput(
  author: string,
  comment: string,
  rating: number,
  lang: Language,
): string | null {
  if (author.trim().length < 2) {
    return lang === 'ar' ? 'يرجى كتابة اسمك.' : 'Please enter your name.';
  }
  if (rating < 1 || rating > 5) {
    return lang === 'ar' ? 'يرجى اختيار تقييم من 1 إلى 5.' : 'Please pick a rating from 1 to 5.';
  }
  if (comment.trim().length < 6) {
    return lang === 'ar'
      ? 'يرجى كتابة تعليق قصير عن تجربتك.'
      : 'Please share a brief comment about your visit.';
  }
  return null;
}

export function computeCombinedRating(
  baseRating: number,
  baseCount: number,
  userReviews: ReviewItem[],
): { average: number; totalCount: number } {
  const added = userReviews.filter((r) => r.isUserSubmitted);
  if (added.length === 0) {
    return { average: baseRating, totalCount: baseCount };
  }
  const weightedSum =
    baseRating * baseCount + added.reduce((acc, review) => acc + review.rating, 0);
  const totalCount = baseCount + added.length;
  return {
    average: Math.round((weightedSum / totalCount) * 10) / 10,
    totalCount,
  };
}

export function verifyAdminPin(input: string, expectedPin: string): boolean {
  const cleanInput = input.trim();
  const cleanExpected = expectedPin.trim();
  return cleanInput.length === 4 && cleanInput === cleanExpected;
}

export function isStoreOpenNow(override: StoreStatusOverride, date = new Date()): boolean {
  if (override === 'open') return true;
  if (override === 'closed') return false;
  const hour = date.getHours();
  // Restaurant runs daily from 9:00 AM through 2:00 AM
  return hour >= 9 || hour < 2;
}

export function calculateAdminMetrics(
  menuItems: MenuItem[],
  reservations: ReservationRecord[],
  orders: OrderRecord[],
) {
  const availableDishes = menuItems.filter((item) => !item.isSoldOut).length;
  const soldOutDishes = menuItems.length - availableDishes;
  const activeReservations = reservations.filter((r) => r.status !== 'cancelled').length;
  const confirmedRevenue = orders.reduce((sum, ord) => sum + ord.totalEgp, 0);
  const newOrdersCount = orders.filter((ord) => ord.status === 'new').length;
  return {
    totalDishes: menuItems.length,
    availableDishes,
    soldOutDishes,
    activeReservations,
    ordersCount: orders.length,
    newOrdersCount,
    confirmedRevenue,
  };
}
