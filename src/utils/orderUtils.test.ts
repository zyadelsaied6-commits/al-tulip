import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS, INITIAL_REVIEWS } from '../data/restaurantData';
import {
  addConfiguredItemToCart,
  buildOrderRecord,
  buildWhatsAppOrderText,
  buildWhatsAppReservationText,
  calculateAdminMetrics,
  calculateConfiguredUnitPrice,
  calculateOrderTotals,
  computeCombinedRating,
  filterMenuItems,
  generateReservationCode,
  getCartCount,
  isStoreOpenNow,
  updateCartItemQuantity,
  validateOrderForm,
  validateReservationInput,
  validateReviewInput,
  verifyAdminPin,
} from './orderUtils';

test('filterMenuItems filters by category, search, and signature toggle', () => {
  const pizzas = filterMenuItems(MENU_ITEMS, 'pizza', '');
  assert.ok(pizzas.length >= 3);
  assert.ok(pizzas.every((item) => item.category === 'pizza'));

  const signatures = filterMenuItems(MENU_ITEMS, 'all', '', true);
  assert.ok(signatures.length >= 4);
  assert.ok(signatures.every((item) => item.isSignature));

  const arabicMatch = filterMenuItems(MENU_ITEMS, 'all', 'فورتي');
  assert.equal(arabicMatch[0].id, 'frutti-di-mare');
});

test('configured cart pricing handles sizes, extras, notes, and quantities', () => {
  const pizza = MENU_ITEMS.find((i) => i.id === 'frutti-di-mare')!;
  const large = pizza.sizes!.find((s) => s.id === 'lg')!;
  const extraCheese = pizza.extras![0];

  const unit = calculateConfiguredUnitPrice(pizza, large, [extraCheese]);
  assert.equal(unit, pizza.priceEgp + large.priceDelta + extraCheese.priceDelta);

  let cart = addConfiguredItemToCart([], pizza, large, [extraCheese], 'بدون فلفل', 1);
  cart = addConfiguredItemToCart(cart, pizza, large, [extraCheese], 'بدون فلفل', 2);
  assert.equal(cart.length, 1);
  assert.equal(getCartCount(cart), 3);

  const deliveryTotals = calculateOrderTotals(cart, 'delivery');
  assert.equal(deliveryTotals.subtotal, unit * 3);
  assert.equal(deliveryTotals.deliveryFee, 25);
  assert.equal(deliveryTotals.total, unit * 3 + 25);

  const summary = buildWhatsAppOrderText(
    cart,
    { customerName: 'زياد', phone: '01015558777', serviceMode: 'delivery', note: 'ميدان الساعة' },
    'ar',
  );
  assert.match(summary, /كبير/);
  assert.match(summary, /جبنة موزاريلا إضافية/);
  assert.match(summary, /بدون فلفل/);

  cart = updateCartItemQuantity(cart, cart[0].cartKey, -3);
  assert.equal(cart.length, 0);
});

test('reservation validation, code format, and WhatsApp summary work accurately', () => {
  assert.ok(validateReservationInput('', '01015558777', '2026-12-20', '9:00 م', 4, 'ar'));
  assert.ok(validateReservationInput('كريم', '123', '2026-12-20', '9:00 م', 4, 'ar'));
  assert.ok(validateReservationInput('كريم', '01015558777', '', '9:00 م', 4, 'ar'));
  assert.ok(validateReservationInput('كريم', '01015558777', '2026-12-20', '9:00 م', 0, 'ar'));
  assert.equal(
    validateReservationInput('كريم علي', '01015558777', '2026-12-20', '9:00 م', 4, 'ar'),
    null,
  );

  const code = generateReservationCode(123456);
  assert.match(code, /^TLP-\d{4}$/);

  const text = buildWhatsAppReservationText(
    {
      id: 'r1',
      code,
      guestName: 'كريم علي',
      phone: '01015558777',
      date: '2026-12-20',
      timeSlot: '9:00 م',
      guests: 4,
      zone: 'family',
      note: 'طاولة قريبة من النافذة',
      createdAt: new Date().toISOString(),
    },
    'ar',
  );
  assert.match(text, /قسم العوائل/);
  assert.match(text, new RegExp(code));
});

test('validateOrderForm, validateReviewInput, and rating calculations hold', () => {
  assert.ok(
    validateOrderForm({ customerName: 'أحمد', phone: '01015558777', serviceMode: 'delivery', note: '' }, 'ar'),
  );
  assert.ok(validateReviewInput('سارة', 'حلو', 5, 'ar'));
  const stats = computeCombinedRating(4.3, 194, INITIAL_REVIEWS);
  assert.equal(stats.totalCount, 194);
  assert.equal(stats.average, 4.3);
});

test('admin PIN, store status override, order logging, and metrics work', () => {
  assert.equal(verifyAdminPin('2026', '2026'), true);
  assert.equal(verifyAdminPin('1234', '2026'), false);
  assert.equal(verifyAdminPin('202', '2026'), false);

  assert.equal(isStoreOpenNow('open', new Date('2026-12-19T05:00:00')), true);
  assert.equal(isStoreOpenNow('closed', new Date('2026-12-19T18:00:00')), false);
  assert.equal(isStoreOpenNow('auto', new Date('2026-12-19T18:00:00')), true);
  assert.equal(isStoreOpenNow('auto', new Date('2026-12-19T04:00:00')), false);

  const dish = MENU_ITEMS[0];
  const cart = addConfiguredItemToCart([], dish);
  const order = buildOrderRecord(
    cart,
    { customerName: 'زياد', phone: '01015558777', serviceMode: 'dine_in', note: 'طاولة 3' },
    99999,
  );
  assert.match(order.code, /^ORD-\d{4}$/);
  assert.equal(order.totalEgp, dish.priceEgp);

  const metrics = calculateAdminMetrics(
    [{ ...dish, isSoldOut: true }, MENU_ITEMS[1]],
    [
      {
        id: 'r1',
        code: 'TLP-1111',
        guestName: 'علي',
        phone: '01015558777',
        date: '2026-12-20',
        timeSlot: '9:00 م',
        guests: 2,
        zone: 'main_hall',
        note: '',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      },
    ],
    [order],
  );
  assert.equal(metrics.availableDishes, 1);
  assert.equal(metrics.soldOutDishes, 1);
  assert.equal(metrics.activeReservations, 1);
  assert.equal(metrics.confirmedRevenue, dish.priceEgp);
});
