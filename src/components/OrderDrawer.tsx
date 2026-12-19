import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { SERVICE_LABELS, UI, tText } from '../data/i18n';
import type {
  CartItem,
  Language,
  OrderFormState,
  OrderRecord,
  ServiceMode,
} from '../types/restaurant';
import {
  buildOrderRecord,
  buildWhatsAppOrderText,
  calculateOrderTotals,
  validateOrderForm,
} from '../utils/orderUtils';
import { playSuccessChime } from '../utils/soundFx';

interface OrderDrawerProps {
  open: boolean;
  lang: Language;
  cart: CartItem[];
  whatsappNumber: string;
  soundEnabled: boolean;
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onClearCart: () => void;
  onOrderCreated: (record: OrderRecord) => void;
  onGoToMenu: () => void;
}

export function OrderDrawer({
  open,
  lang,
  cart,
  whatsappNumber,
  soundEnabled,
  onClose,
  onUpdateQuantity,
  onClearCart,
  onOrderCreated,
  onGoToMenu,
}: OrderDrawerProps) {
  const [form, setForm] = useState<OrderFormState>({
    customerName: '',
    phone: '',
    serviceMode: 'dine_in',
    note: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const totals = calculateOrderTotals(cart, form.serviceMode);
  const currency = UI.currency[lang];

  const serviceOptions: { id: ServiceMode; label: string }[] = [
    { id: 'dine_in', label: SERVICE_LABELS.dine_in[lang] },
    { id: 'curbside', label: lang === 'ar' ? 'للسيارة' : lang === 'fr' ? 'Voiture' : lang === 'ru' ? 'К авто' : 'Curbside' },
    { id: 'delivery', label: lang === 'ar' ? 'توصيل (+25)' : lang === 'fr' ? 'Livraison (+25)' : lang === 'ru' ? 'Доставка (+25)' : 'Delivery (+25)' },
  ];

  const handlePrepareOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr = validateOrderForm(form, lang);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    setError(null);
    const summary = buildWhatsAppOrderText(cart, form, lang);
    onOrderCreated(buildOrderRecord(cart, form));
    playSuccessChime(soundEnabled);
    setPreparedSummary(summary);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const slideOffset = lang === 'ar' ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={UI.nav.order[lang]}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/68 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: 0 }}
            exit={{ x: slideOffset }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className={`relative w-full max-w-md h-full bg-[var(--bg-surface)] text-[var(--ink-primary)] border-s border-[var(--rule)] flex flex-col shadow-2xl ${
              lang === 'ar' ? 'mr-auto' : 'ml-auto'
            }`}
          >
            <div className="px-6 py-5 border-b border-[var(--rule)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[var(--accent-brass)]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold">{UI.nav.order[lang]}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-[var(--bg-surface-2)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center justify-center cursor-pointer ios-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[var(--ink-muted)] mb-4" aria-hidden="true" />
                  <p className="text-base font-semibold">
                    {lang === 'ar' ? 'سلتك فارغة حالياً' : lang === 'fr' ? 'Votre panier est vide' : lang === 'ru' ? 'Корзина пуста' : 'Your order tray is empty'}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {lang === 'ar'
                      ? 'تصفح القائمة وأضف أطباقك المفضلة مع تخصيص الحجم والإضافات.'
                      : 'Explore the menu and customize dishes to start your order.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToMenu();
                    }}
                    className="mt-6 px-5 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] text-[var(--ink-on-accent)] rounded-[14px] hover:bg-[var(--accent-garnet-hover)] ios-press cursor-pointer"
                  >
                    {UI.home.ctaMenu[lang]}
                  </button>
                </div>
              ) : preparedSummary ? (
                <div className="space-y-5">
                  <div className="ios-inset p-5">
                    <p className="text-sm font-bold text-[var(--accent-brass)] mb-2">
                      {lang === 'ar'
                        ? 'تم تجهيز طلبك للإرسال عبر واتساب'
                        : 'Your order is ready for WhatsApp'}
                    </p>
                    <pre className="whitespace-pre-wrap text-xs md:text-sm leading-relaxed font-sans">
                      {preparedSummary}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={`https://wa.me/${(whatsappNumber || RESTAURANT_INFO.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
                        preparedSummary,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-[var(--ink-on-accent)] rounded-[16px] ios-press"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'ar' ? 'إرسال الطلب عبر واتساب' : 'Send via WhatsApp'}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-hover)] rounded-[16px] ios-press cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[var(--accent-brass)]" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'تم نسخ الملخص' : 'Order copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'نسخ نص الطلب' : 'Copy order text'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreparedSummary(null)}
                      className="text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] py-2 cursor-pointer"
                    >
                      {lang === 'ar' ? 'تعديل الطلب أو البيانات' : 'Edit details'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="divide-y divide-[var(--rule)]">
                    {cart.map((entry) => (
                      <div key={entry.cartKey} className="py-3.5 flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold">
                            {tText(entry.item.name, lang)}
                            {entry.selectedSize && (
                              <span className="font-normal text-xs text-[var(--ink-secondary)] ms-1">
                                ({tText(entry.selectedSize.label, lang)})
                              </span>
                            )}
                          </h3>
                          {entry.selectedExtras.length > 0 && (
                            <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5">
                              + {entry.selectedExtras.map((e) => tText(e.label, lang)).join(' · ')}
                            </p>
                          )}
                          {entry.kitchenNote && (
                            <p className="text-[11px] text-[var(--accent-brass)] mt-0.5">{entry.kitchenNote}</p>
                          )}
                          <p className="text-xs font-semibold tabular-nums mt-1">
                            {entry.unitPrice * entry.quantity} {currency}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] border border-[var(--rule)] rounded-[12px] p-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.cartKey, -1)}
                            aria-label={`Decrease ${entry.item.name.en}`}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-[8px] hover:bg-[var(--bg-surface)] cursor-pointer ios-press"
                          >
                            {entry.quantity === 1 ? (
                              <Trash2 className="w-3.5 h-3.5 text-[var(--accent-garnet)]" />
                            ) : (
                              <Minus className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.cartKey, 1)}
                            aria-label={`Increase ${entry.item.name.en}`}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-[8px] hover:bg-[var(--bg-surface)] cursor-pointer ios-press"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold mb-2">
                      {lang === 'ar' ? 'طريقة الاستلام' : 'Service mode'}
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[var(--bg-surface-2)] border border-[var(--rule)] rounded-[16px]">
                      {serviceOptions.map((opt) => {
                        const active = form.serviceMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, serviceMode: opt.id }))
                            }
                            className={`py-2 px-1.5 text-[11px] font-semibold rounded-[12px] transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[var(--bg-surface)] text-[var(--accent-brass)] shadow-sm border border-[var(--rule)]'
                                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form id="order-checkout-form" onSubmit={handlePrepareOrder} className="space-y-3.5">
                    <div>
                      <label htmlFor="order-name" className="block text-xs font-semibold mb-1">
                        {UI.reserve.name[lang]}
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        value={form.customerName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, customerName: e.target.value }))
                        }
                        placeholder={lang === 'ar' ? 'الاسم بالكامل' : 'Full name'}
                        className="w-full px-3.5 py-2.5 ios-input text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="order-phone" className="block text-xs font-semibold mb-1">
                        {UI.reserve.phone[lang]}
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="010 15558777"
                        className="w-full px-3.5 py-2.5 ios-input text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="order-note" className="block text-xs font-semibold mb-1">
                        {form.serviceMode === 'delivery'
                          ? lang === 'ar'
                            ? 'العنوان في العريش (مطلوب)'
                            : 'Delivery address (required)'
                          : lang === 'ar'
                            ? 'رقم الطاولة / ملاحظة للسيارة (اختياري)'
                            : 'Table / car note (optional)'}
                      </label>
                      <input
                        id="order-note"
                        type="text"
                        value={form.note}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, note: e.target.value }))
                        }
                        placeholder={
                          form.serviceMode === 'delivery'
                            ? lang === 'ar'
                              ? 'اسم الشارع، العمارة، علامة مميزة'
                              : 'Street, building, landmark'
                            : lang === 'ar'
                              ? 'مثال: طاولة ٢ أو سيارة سوداء'
                              : 'e.g. Table 2 or black sedan'
                        }
                        className="w-full px-3.5 py-2.5 ios-input text-sm"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[var(--accent-red)]">
                        {error}
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {cart.length > 0 && !preparedSummary && (
              <div className="px-6 py-5 safe-pb border-t border-[var(--rule)] bg-[var(--bg-surface-2)]/65 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[var(--ink-secondary)]">
                    <span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                    <span className="tabular-nums">
                      {totals.subtotal} {currency}
                    </span>
                  </div>
                  {totals.deliveryFee > 0 && (
                    <div className="flex items-center justify-between text-[var(--ink-secondary)]">
                      <span>{lang === 'ar' ? 'رسوم التوصيل' : 'Delivery fee'}</span>
                      <span className="tabular-nums">
                        {totals.deliveryFee} {currency}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between font-bold text-base pt-2 border-t border-[var(--rule)]">
                    <span>{lang === 'ar' ? 'الإجمالي التقديري' : 'Estimated total'}</span>
                    <span data-testid="order-total" className="tabular-nums">
                      {totals.total} {currency}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="px-3 py-3 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-red)] transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'تفريغ' : 'Clear'}
                  </button>
                  <button
                    type="submit"
                    form="order-checkout-form"
                    className="flex-1 py-3 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-[var(--ink-on-accent)] rounded-[16px] ios-press cursor-pointer"
                  >
                    {lang === 'ar' ? 'تجهيز الطلب لواتساب' : 'Prepare WhatsApp Order'}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
