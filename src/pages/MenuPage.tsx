import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import { CATEGORY_LABELS_EXTRA, UI, tText } from '../data/i18n';
import type {
  CartItem,
  Language,
  MenuCategoryId,
  MenuItem,
} from '../types/restaurant';
import { filterMenuItems } from '../utils/orderUtils';
import { LUXURY_EASE, PageTransition } from '../components/PageTransition';

interface MenuPageProps {
  lang: Language;
  menuItems: MenuItem[];
  initialCategory: MenuCategoryId;
  cart: CartItem[];
  onCategoryChange: (cat: MenuCategoryId) => void;
  onSelectDish: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

function getCategoryLabel(catId: MenuCategoryId, lang: Language): string {
  const cat = MENU_CATEGORIES.find((c) => c.id === catId);
  if (!cat) return '';
  if (lang === 'ar' || lang === 'en') return cat.label[lang];
  return CATEGORY_LABELS_EXTRA[catId][lang];
}

export function MenuPage({
  lang,
  menuItems,
  initialCategory,
  cart,
  onCategoryChange,
  onSelectDish,
  onQuickAdd,
}: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [signatureOnly, setSignatureOnly] = useState(false);

  const filteredItems = useMemo(
    () => filterMenuItems(menuItems, initialCategory, searchQuery, signatureOnly),
    [menuItems, initialCategory, searchQuery, signatureOnly],
  );

  const cartQtyByItem = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of cart) {
      map.set(entry.item.id, (map.get(entry.item.id) || 0) + entry.quantity);
    }
    return map;
  }, [cart]);

  const currency = UI.currency[lang];

  return (
    <PageTransition>
      <div className="bg-[var(--bg-page)] text-[var(--ink-primary)] pt-24 md:pt-28 pb-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--rule)]">
            <div>
              <p className="text-xs md:text-sm font-medium text-[var(--accent-brass)] mb-1.5">
                {UI.menu.eyebrow[lang]}
              </p>
              <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
                {UI.menu.title[lang]}
              </h1>
              <p className="mt-2.5 text-sm md:text-base text-[var(--ink-secondary)]">
                {UI.menu.subtitle[lang]}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-72">
                <label htmlFor="menu-page-search" className="sr-only">
                  {UI.menu.searchPlaceholder[lang]}
                </label>
                <Search
                  className={`w-4 h-4 text-[var(--ink-secondary)] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                    lang === 'ar' ? 'right-3.5' : 'left-3.5'
                  }`}
                  aria-hidden="true"
                />
                <input
                  id="menu-page-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={UI.menu.searchPlaceholder[lang]}
                  className={`w-full py-2.5 ios-input text-sm ${
                    lang === 'ar' ? 'pr-10 pl-9' : 'pl-10 pr-9'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className={`absolute top-1/2 -translate-y-1/2 p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer ${
                      lang === 'ar' ? 'left-2' : 'right-2'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSignatureOnly((v) => !v)}
                aria-pressed={signatureOnly}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs md:text-sm font-semibold rounded-[14px] cursor-pointer ios-press whitespace-nowrap ${
                  signatureOnly
                    ? 'bg-[var(--accent-garnet)] text-[var(--ink-on-accent)]'
                    : 'bg-[var(--bg-surface)] border border-[var(--rule)] text-[var(--ink-primary)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{UI.menu.signatures[lang]}</span>
              </button>
            </div>
          </div>

          {/* iOS Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--rule)]"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = initialCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category.id)}
                  className={`relative px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer rounded-full transition-colors ${
                    active
                      ? 'text-[var(--ink-primary)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menuPageCatPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[var(--accent-brass-soft)] border border-[var(--accent-brass)]/35 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{getCategoryLabel(category.id, lang)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 text-xs md:text-sm text-[var(--ink-secondary)] tabular-nums">
            {UI.menu.countLabel[lang]}: {filteredItems.length}
          </div>

          {/* Menu Grid */}
          {filteredItems.length === 0 ? (
            <div className="mt-8 py-16 text-center ios-card">
              <p className="text-base font-semibold">{UI.menu.empty[lang]}</p>
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  setSearchQuery('');
                  setSignatureOnly(false);
                }}
                className="mt-4 px-5 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] text-[var(--ink-on-accent)] rounded-full cursor-pointer ios-press"
              >
                {UI.menu.reset[lang]}
              </button>
            </div>
          ) : (
            <motion.div
              layout
              data-testid="menu-grid"
              className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const qty = cartQtyByItem.get(item.id) || 0;
                  const catLabel = getCategoryLabel(item.category, lang);
                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className={`group ios-card overflow-hidden flex flex-col justify-between transition-opacity ${
                        item.isSoldOut ? 'opacity-65' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectDish(item)}
                        className="text-start flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-brass)]"
                      >
                        {item.image && (
                          <div className="w-full aspect-[4/3] bg-[var(--bg-surface-2)] overflow-hidden">
                            <img
                              src={item.image}
                              alt={tText(item.name, lang)}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="p-5 flex-1 flex flex-col">
                          <p className="text-xs text-[var(--ink-secondary)]">
                            <span>{catLabel}</span>
                            {item.isSignature && !item.isSoldOut && (
                              <>
                                <span className="mx-1.5" aria-hidden="true">·</span>
                                <span className="text-[var(--accent-brass)] font-semibold">
                                  {UI.menu.signatureBadge[lang]}
                                </span>
                              </>
                            )}
                            {item.isSoldOut && (
                              <>
                                <span className="mx-1.5" aria-hidden="true">·</span>
                                <span className="text-[var(--accent-red)] font-semibold">
                                  {UI.menu.soldOut[lang]}
                                </span>
                              </>
                            )}
                            {item.prepMinutes && !item.isSoldOut && (
                              <>
                                <span className="mx-1.5" aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {item.prepMinutes} {UI.menu.minutes[lang]}
                                </span>
                              </>
                            )}
                          </p>
                          <h2 className="mt-1.5 font-display text-lg font-bold group-hover:text-[var(--accent-brass)] transition-colors">
                            {tText(item.name, lang)}
                          </h2>
                          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                            {tText(item.description, lang)}
                          </p>
                        </div>
                      </button>

                      <div className="px-5 pb-5 pt-3 flex items-center justify-between gap-3 border-t border-[var(--rule)]">
                        <span className="text-base font-bold tabular-nums whitespace-nowrap">
                          {item.isPriceFrom && (
                            <span className="text-xs font-normal text-[var(--ink-secondary)] me-1">
                              {UI.menu.from[lang]}
                            </span>
                          )}
                          {item.priceEgp}
                          <span className="text-xs font-medium text-[var(--ink-secondary)] ms-1">
                            {currency}
                          </span>
                        </span>

                        <div className="flex items-center gap-2">
                          {qty > 0 && (
                            <span className="text-xs font-bold text-[var(--accent-brass)] tabular-nums">
                              {qty}×
                            </span>
                          )}
                          <button
                            type="button"
                            disabled={item.isSoldOut}
                            onClick={() => onQuickAdd(item)}
                            aria-label={`${UI.menu.add[lang]} ${item.name.en}`}
                            className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold bg-[var(--bg-surface-2)] hover:bg-[var(--accent-garnet)] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed rounded-full cursor-pointer ios-press whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{item.isSoldOut ? UI.menu.soldOut[lang] : UI.menu.add[lang]}</span>
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
