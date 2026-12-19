import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { DesktopNavbar } from './components/DesktopNavbar';
import { DishModal } from './components/DishModal';
import { Footer } from './components/Footer';
import { MobileTabBar } from './components/MobileTabBar';
import { OpeningIntro } from './components/OpeningIntro';
import { OrderDrawer } from './components/OrderDrawer';
import { INITIAL_REVIEWS, MENU_ITEMS, RESTAURANT_INFO } from './data/restaurantData';
import { isRtlLanguage } from './data/i18n';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservePage } from './pages/ReservePage';
import type {
  CartItem,
  DishOption,
  Language,
  MenuCategoryId,
  MenuItem,
  OrderRecord,
  OrderStatus,
  PageRoute,
  ReservationRecord,
  ReservationStatus,
  ReviewItem,
  StoreSettings,
  ThemeMode,
} from './types/restaurant';
import {
  addConfiguredItemToCart,
  computeCombinedRating,
  getCartCount,
  isStoreOpenNow,
  updateCartItemQuantity,
} from './utils/orderUtils';
import { resumeAudioContext } from './utils/soundFx';

const STORAGE_KEYS = {
  cart: 'al_tulip_cart_v3',
  menu: 'al_tulip_menu_v3',
  reviews: 'al_tulip_reviews_v3',
  reservations: 'al_tulip_reservations_v3',
  orders: 'al_tulip_orders_v3',
  settings: 'al_tulip_settings_v3',
  lang: 'al_tulip_lang_v3',
  theme: 'al_tulip_theme_v3',
};

const DEFAULT_SETTINGS: StoreSettings = {
  adminPin: '2026',
  statusOverride: 'auto',
  announcement: '',
  whatsappNumber: RESTAURANT_INFO.whatsappNumber,
  soundEnabled: true,
};

function readRouteFromHash(): PageRoute {
  const cleaned = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'menu' || cleaned === 'reserve' || cleaned === 'about' || cleaned === 'contact') {
    return cleaned;
  }
  if (cleaned === 'vault' || cleaned === 'admin') {
    return 'admin';
  }
  return 'home';
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  // Always lands directly on the main Home screen on fresh open (no splash/intro blocker)
  const [route, setRoute] = useState<PageRoute>(() => readRouteFromHash());
  const [menuCategory, setMenuCategory] = useState<MenuCategoryId>('all');
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === 'en' || saved === 'fr' || saved === 'ru' || saved === 'ar') return saved;
      return 'ar';
    } catch {
      return 'ar';
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    loadJson<MenuItem[]>(STORAGE_KEYS.menu, MENU_ITEMS),
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(STORAGE_KEYS.cart, []));
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    loadJson<ReviewItem[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS),
  );
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadJson<ReservationRecord[]>(STORAGE_KEYS.reservations, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadJson<OrderRecord[]>(STORAGE_KEYS.orders, []),
  );
  const [settings, setSettings] = useState<StoreSettings>(() =>
    ({ ...DEFAULT_SETTINGS, ...loadJson<Partial<StoreSettings>>(STORAGE_KEYS.settings, {}) }),
  );
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showOpeningIntro, setShowOpeningIntro] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return false;
      const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
      if (hash === 'vault' || hash === 'admin') return false;
      return true;
    } catch {
      return false;
    }
  });

  // Secret multi-tap detector (5 rapid taps within 2.5s on the Al Tulip brand mark)
  const secretTapRef = useRef<{ count: number; lastTs: number }>({ count: 0, lastTs: 0 });

  const handleNavigate = useCallback((nextRoute: PageRoute, category?: MenuCategoryId) => {
    if (category) {
      setMenuCategory(category);
    }
    setRoute(nextRoute);
    const targetHash =
      nextRoute === 'home' ? '#/' : nextRoute === 'admin' ? '#/vault' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowOpeningIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    void resumeAudioContext();
    setShowOpeningIntro(true);
  }, []);

  const handleSecretTap = useCallback(() => {
    const now = Date.now();
    if (now - secretTapRef.current.lastTs > 2500) {
      secretTapRef.current = { count: 1, lastTs: now };
    } else {
      secretTapRef.current = {
        count: secretTapRef.current.count + 1,
        lastTs: now,
      };
    }
    if (secretTapRef.current.count >= 5) {
      secretTapRef.current = { count: 0, lastTs: 0 };
      handleNavigate('admin');
    }
  }, [handleNavigate]);

  // Listen for hash changes & secret keyboard shortcut (Ctrl/Cmd + Shift + A)
  useEffect(() => {
    const onHashChange = () => setRoute(readRouteFromHash());
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        handleNavigate('admin');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleNavigate]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtlLanguage(lang) ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0D0C' : '#F2F2F7');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(menuItems));
    } catch {
      // ignore
    }
  }, [menuItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      // ignore
    }
  }, [reservations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const handleQuickAdd = (item: MenuItem) => {
    if (item.isSoldOut) return;
    setCart((prev) => addConfiguredItemToCart(prev, item));
  };

  const handleConfirmConfiguredAdd = (
    item: MenuItem,
    size: DishOption | undefined,
    extras: DishOption[],
    note: string,
    qty: number,
  ) => {
    if (item.isSoldOut) return;
    setCart((prev) => addConfiguredItemToCart(prev, item, size, extras, note, qty));
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, cartKey, delta));
  };

  const handleCreateReservation = (record: ReservationRecord) => {
    setReservations((prev) => [record, ...prev]);
  };

  const handleUpdateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleOrderCreated = (record: OrderRecord) => {
    setOrders((prev) => [record, ...prev]);
  };

  const handleUpdateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const handleDeleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const handleUpdateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const handleAddMenuItem = (item: MenuItem) => {
    setMenuItems((prev) => [item, ...prev]);
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateSettings = (patch: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleResetAllData = () => {
    setMenuItems(MENU_ITEMS);
    setReviews(INITIAL_REVIEWS);
    setReservations([]);
    setOrders([]);
    setSettings(DEFAULT_SETTINGS);
  };

  const cartCount = useMemo(() => getCartCount(cart), [cart]);
  const ratingStats = useMemo(
    () =>
      computeCombinedRating(
        RESTAURANT_INFO.ratingBase,
        RESTAURANT_INFO.reviewsCountBase,
        reviews,
      ),
    [reviews],
  );
  const openNow = useMemo(
    () => isStoreOpenNow(settings.statusOverride),
    [settings.statusOverride],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={isRtlLanguage(lang) ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-300"
      >
        <OpeningIntro
          visible={showOpeningIntro}
          lang={lang}
          soundEnabled={settings.soundEnabled}
          onToggleSound={() =>
            handleUpdateSettings({ soundEnabled: !settings.soundEnabled })
          }
          onComplete={handleIntroComplete}
        />

        <DesktopNavbar
          lang={lang}
          theme={theme}
          activeRoute={route}
          cartCount={cartCount}
          onNavigate={handleNavigate}
          onOpenCart={() => setIsCartOpen(true)}
          onSelectLanguage={setLang}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onSecretTap={handleSecretTap}
        />

        <main>
          <AnimatePresence mode="wait">
            {route === 'home' && (
              <HomePage
                key="home"
                lang={lang}
                ratingAverage={ratingStats.average}
                ratingCount={ratingStats.totalCount}
                menuCount={menuItems.length}
                isOpenNow={openNow}
                announcement={settings.announcement}
                onNavigate={handleNavigate}
              />
            )}
            {route === 'menu' && (
              <MenuPage
                key="menu"
                lang={lang}
                menuItems={menuItems}
                initialCategory={menuCategory}
                cart={cart}
                onCategoryChange={setMenuCategory}
                onSelectDish={setSelectedDish}
                onQuickAdd={handleQuickAdd}
              />
            )}
            {route === 'reserve' && (
              <ReservePage
                key="reserve"
                lang={lang}
                whatsappNumber={settings.whatsappNumber}
                reservations={reservations}
                onCreateReservation={handleCreateReservation}
                onCancelReservation={handleCancelReservation}
              />
            )}
            {route === 'about' && <AboutPage key="about" lang={lang} />}
            {route === 'contact' && (
              <ContactPage
                key="contact"
                lang={lang}
                whatsappNumber={settings.whatsappNumber}
                reviews={reviews}
                ratingAverage={ratingStats.average}
                ratingCount={ratingStats.totalCount}
                onAddReview={handleAddReview}
              />
            )}
            {route === 'admin' && (
              <AdminPage
                key="admin"
                lang={lang}
                isUnlocked={adminUnlocked}
                settings={settings}
                menuItems={menuItems}
                reservations={reservations}
                orders={orders}
                reviews={reviews}
                ratingAverage={ratingStats.average}
                ratingCount={ratingStats.totalCount}
                onUnlock={() => setAdminUnlocked(true)}
                onLockAndExit={() => {
                  setAdminUnlocked(false);
                  handleNavigate('home');
                }}
                onBackToSite={() => handleNavigate('home')}
                onUpdateSettings={handleUpdateSettings}
                onUpdateMenuItem={handleUpdateMenuItem}
                onAddMenuItem={handleAddMenuItem}
                onDeleteMenuItem={handleDeleteMenuItem}
                onUpdateReservationStatus={handleUpdateReservationStatus}
                onDeleteReservation={handleCancelReservation}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onDeleteOrder={handleDeleteOrder}
                onDeleteReview={handleDeleteReview}
                onResetAllData={handleResetAllData}
              />
            )}
          </AnimatePresence>
        </main>

        {route !== 'admin' && (
          <Footer
            lang={lang}
            whatsappNumber={settings.whatsappNumber}
            onNavigate={handleNavigate}
            onSelectLanguage={setLang}
            onSecretTap={handleSecretTap}
            onReplayIntro={handleReplayIntro}
          />
        )}

        {route !== 'admin' && (
          <MobileTabBar
            lang={lang}
            activeRoute={route}
            onNavigate={handleNavigate}
          />
        )}

        <DishModal
          item={selectedDish}
          lang={lang}
          onClose={() => setSelectedDish(null)}
          onConfirmAdd={handleConfirmConfiguredAdd}
        />

        <OrderDrawer
          open={isCartOpen}
          lang={lang}
          cart={cart}
          whatsappNumber={settings.whatsappNumber}
          soundEnabled={settings.soundEnabled}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onClearCart={() => setCart([])}
          onOrderCreated={handleOrderCreated}
          onGoToMenu={() => handleNavigate('menu')}
        />
      </div>
    </MotionConfig>
  );
}
