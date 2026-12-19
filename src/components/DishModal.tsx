import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Minus, Plus, X } from 'lucide-react';
import { UI, tText } from '../data/i18n';
import type { DishOption, Language, MenuItem } from '../types/restaurant';
import { calculateConfiguredUnitPrice } from '../utils/orderUtils';
import { LUXURY_EASE } from './PageTransition';

interface DishModalProps {
  item: MenuItem | null;
  lang: Language;
  onClose: () => void;
  onConfirmAdd: (
    item: MenuItem,
    size: DishOption | undefined,
    extras: DishOption[],
    note: string,
    qty: number,
  ) => void;
}

export function DishModal({ item, lang, onClose, onConfirmAdd }: DishModalProps) {
  const [selectedSize, setSelectedSize] = useState<DishOption | undefined>(undefined);
  const [selectedExtras, setSelectedExtras] = useState<DishOption[]>([]);
  const [kitchenNote, setKitchenNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setSelectedSize(item.sizes?.[0]);
      setSelectedExtras([]);
      setKitchenNote('');
      setQuantity(1);
    }
  }, [item]);

  const toggleExtra = (extra: DishOption) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra],
    );
  };

  const unitPrice = item
    ? calculateConfiguredUnitPrice(item, selectedSize, selectedExtras)
    : 0;
  const totalPrice = unitPrice * quantity;
  const currency = UI.currency[lang];

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/68 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
            className="relative w-full md:max-w-xl max-h-[90svh] bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--rule)] rounded-t-[30px] md:rounded-[26px] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* iOS sheet grabber */}
            <div className="md:hidden pt-2.5 pb-1 flex justify-center shrink-0">
              <span className="w-10 h-1.5 rounded-full bg-[var(--ink-muted)]/40" aria-hidden="true" />
            </div>

            {item.image && (
              <div className="relative h-48 md:h-56 shrink-0 bg-[var(--bg-surface-2)] overflow-hidden">
                <img
                  src={item.image}
                  alt={tText(item.name, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className={`absolute top-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white inline-flex items-center justify-center cursor-pointer ios-press hover:bg-black/80 ${
                    lang === 'ar' ? 'left-3' : 'right-3'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 md:px-7 py-5 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="dish-modal-title" className="font-display text-2xl font-bold">
                    {tText(item.name, lang)}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {tText(item.description, lang)}
                  </p>
                </div>
                {!item.image && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="w-9 h-9 rounded-full bg-[var(--bg-surface-2)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center justify-center cursor-pointer shrink-0 ios-press"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* iOS Segmented Size Selector */}
              {item.sizes && item.sizes.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[var(--ink-primary)] mb-2.5">
                    {lang === 'ar' ? 'اختر الحجم' : lang === 'fr' ? 'Choisir la taille' : lang === 'ru' ? 'Выберите размер' : 'Choose size'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 p-1 bg-[var(--bg-surface-2)] rounded-[16px] border border-[var(--rule)]">
                    {item.sizes.map((size) => {
                      const active = selectedSize?.id === size.id;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`relative flex-1 py-2.5 px-3 text-xs md:text-sm font-semibold rounded-[12px] cursor-pointer transition-colors whitespace-nowrap ${
                            active ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="dishSizeBg"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 bg-[var(--bg-surface)] border border-[var(--rule)] rounded-[12px] shadow-sm"
                            />
                          )}
                          <span className="relative z-10">
                            {tText(size.label, lang)}
                            {size.priceDelta > 0 && (
                              <span className="ms-1 text-[11px] font-normal text-[var(--ink-secondary)] tabular-nums">
                                (+{size.priceDelta})
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Extras */}
              {item.extras && item.extras.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[var(--ink-primary)] mb-2.5">
                    {lang === 'ar' ? 'إضافات اختيارية' : lang === 'fr' ? 'Suppléments' : lang === 'ru' ? 'Добавки' : 'Optional extras'}
                  </p>
                  <div className="ios-inset divide-y divide-[var(--rule)] overflow-hidden">
                    {item.extras.map((extra) => {
                      const checked = selectedExtras.some((e) => e.id === extra.id);
                      return (
                        <button
                          key={extra.id}
                          type="button"
                          onClick={() => toggleExtra(extra)}
                          className="w-full py-3 px-3.5 flex items-center justify-between gap-3 text-sm cursor-pointer hover:bg-[var(--bg-surface-hover)] transition-colors"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                                checked
                                  ? 'bg-[var(--accent-garnet)] border-[var(--accent-garnet)] text-white'
                                  : 'border-[var(--rule-strong)] bg-transparent'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.6} />}
                            </span>
                            <span className="font-medium">{tText(extra.label, lang)}</span>
                          </span>
                          <span className="text-xs font-semibold tabular-nums text-[var(--ink-secondary)]">
                            +{extra.priceDelta} {currency}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Kitchen Note */}
              <div>
                <label
                  htmlFor="dish-kitchen-note"
                  className="block text-xs font-semibold mb-1.5"
                >
                  {lang === 'ar' ? 'ملاحظات خاصة للمطبخ (اختياري)' : lang === 'fr' ? 'Note pour la cuisine' : lang === 'ru' ? 'Комментарий кухне' : 'Kitchen note (optional)'}
                </label>
                <input
                  id="dish-kitchen-note"
                  type="text"
                  value={kitchenNote}
                  onChange={(e) => setKitchenNote(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: بدون بصل، تسوية زيادة...' : 'e.g. No onions, well done...'}
                  className="w-full px-3.5 py-2.5 ios-input text-sm"
                />
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="px-5 md:px-7 py-4 safe-pb border-t border-[var(--rule)] bg-[var(--bg-surface-2)]/70 flex items-center gap-3">
              <div className="inline-flex items-center gap-1 bg-[var(--bg-surface)] rounded-[16px] p-1 border border-[var(--rule)]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-[12px] hover:bg-[var(--bg-surface-2)] cursor-pointer ios-press"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-7 text-center text-sm font-bold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-[12px] hover:bg-[var(--bg-surface-2)] cursor-pointer ios-press"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={item.isSoldOut}
                data-testid="dish-modal-confirm"
                onClick={() => {
                  onConfirmAdd(item, selectedSize, selectedExtras, kitchenNote, quantity);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-[16px] bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] disabled:opacity-45 text-[var(--ink-on-accent)] text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer ios-press"
              >
                <span>
                  {item.isSoldOut
                    ? UI.menu.soldOut[lang]
                    : lang === 'ar'
                      ? 'أضف للطلب'
                      : lang === 'fr'
                        ? 'Ajouter'
                        : lang === 'ru'
                          ? 'Добавить'
                          : 'Add to order'}
                </span>
                <span className="tabular-nums">
                  {totalPrice} {currency}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
