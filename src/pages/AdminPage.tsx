import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ClipboardList,
  Delete,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RotateCcw,
  Settings,
  Star,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { BRAND_ASSETS, MENU_CATEGORIES, RESTAURANT_INFO } from '../data/restaurantData';
import { SERVICE_LABELS, UI, ZONE_LABELS, tText } from '../data/i18n';
import type {
  Language,
  MenuCategoryId,
  MenuItem,
  OrderRecord,
  OrderStatus,
  ReservationRecord,
  ReservationStatus,
  ReviewItem,
  StoreSettings,
  StoreStatusOverride,
} from '../types/restaurant';
import { calculateAdminMetrics, verifyAdminPin } from '../utils/orderUtils';
import { playSoftTap, playSuccessChime } from '../utils/soundFx';
import { LUXURY_EASE, PageTransition } from '../components/PageTransition';

type AdminTab = 'overview' | 'menu' | 'reservations' | 'orders' | 'settings';

interface AdminPageProps {
  lang: Language;
  isUnlocked: boolean;
  settings: StoreSettings;
  menuItems: MenuItem[];
  reservations: ReservationRecord[];
  orders: OrderRecord[];
  reviews: ReviewItem[];
  ratingAverage: number;
  ratingCount: number;
  onUnlock: () => void;
  onLockAndExit: () => void;
  onBackToSite: () => void;
  onUpdateSettings: (patch: Partial<StoreSettings>) => void;
  onUpdateMenuItem: (id: string, patch: Partial<MenuItem>) => void;
  onAddMenuItem: (item: MenuItem) => void;
  onDeleteMenuItem: (id: string) => void;
  onUpdateReservationStatus: (id: string, status: ReservationStatus) => void;
  onDeleteReservation: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: OrderStatus) => void;
  onDeleteOrder: (id: string) => void;
  onDeleteReview: (id: string) => void;
  onResetAllData: () => void;
}

export function AdminPage({
  lang,
  isUnlocked,
  settings,
  menuItems,
  reservations,
  orders,
  reviews,
  ratingAverage,
  ratingCount,
  onUnlock,
  onLockAndExit,
  onBackToSite,
  onUpdateSettings,
  onUpdateMenuItem,
  onAddMenuItem,
  onDeleteMenuItem,
  onUpdateReservationStatus,
  onDeleteReservation,
  onUpdateOrderStatus,
  onDeleteOrder,
  onDeleteReview,
  onResetAllData,
}: AdminPageProps) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [menuQuery, setMenuQuery] = useState('');

  // Add new dish form
  const [addDishOpen, setAddDishOpen] = useState(false);
  const [newNameAr, setNewNameAr] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<MenuCategoryId, 'all'>>('mains');
  const [newPrice, setNewPrice] = useState('150');
  const [newDescAr, setNewDescAr] = useState('');
  const [addDishErr, setAddDishErr] = useState<string | null>(null);

  // Settings local draft
  const [pinDraft, setPinDraft] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState<string | null>(null);
  const [announcementDraft, setAnnouncementDraft] = useState(settings.announcement);
  const [whatsappDraft, setWhatsappDraft] = useState(settings.whatsappNumber);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    setAnnouncementDraft(settings.announcement);
  }, [settings.announcement]);

  useEffect(() => {
    setWhatsappDraft(settings.whatsappNumber);
  }, [settings.whatsappNumber]);

  // Verify automatically once 4 digits are entered
  useEffect(() => {
    if (isUnlocked || pinInput.length < 4) return;
    if (verifyAdminPin(pinInput, settings.adminPin)) {
      setPinError(false);
      setPinInput('');
      playSuccessChime(settings.soundEnabled);
      onUnlock();
    } else {
      setPinError(true);
      const t = window.setTimeout(() => {
        setPinInput('');
        setPinError(false);
      }, 650);
      return () => window.clearTimeout(t);
    }
  }, [pinInput, settings.adminPin, isUnlocked, onUnlock]);

  // Physical keyboard digit input when locked
  useEffect(() => {
    if (isUnlocked) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        setPinInput((prev) => (prev.length < 4 ? prev + e.key : prev));
      } else if (e.key === 'Backspace') {
        setPinInput((prev) => prev.slice(0, -1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isUnlocked]);

  const metrics = useMemo(
    () => calculateAdminMetrics(menuItems, reservations, orders),
    [menuItems, reservations, orders],
  );

  const filteredMenu = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    if (!q) return menuItems;
    return menuItems.filter(
      (item) =>
        item.name.ar.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q),
    );
  }, [menuItems, menuQuery]);

  const handleAddDishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(newPrice);
    if (newNameAr.trim().length < 2 || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setAddDishErr(
        lang === 'ar'
          ? 'يرجى إدخال اسم الصنف وسعر صحيح أكبر من صفر.'
          : 'Please enter a valid dish name and price.',
      );
      return;
    }
    const newItem: MenuItem = {
      id: `custom-${Date.now()}`,
      category: newCategory,
      name: {
        ar: newNameAr.trim(),
        en: newNameEn.trim() || newNameAr.trim(),
      },
      description: {
        ar: newDescAr.trim() || 'طبق مميز مضاف من لوحة الإدارة.',
        en: newDescAr.trim() || 'Special dish added by management.',
      },
      priceEgp: Math.round(numericPrice),
      isSignature: false,
      isSoldOut: false,
      isCustom: true,
      prepMinutes: 15,
    };
    onAddMenuItem(newItem);
    setNewNameAr('');
    setNewNameEn('');
    setNewPrice('150');
    setNewDescAr('');
    setAddDishErr(null);
    setAddDishOpen(false);
  };

  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pinDraft)) {
      setPinSavedMsg(lang === 'ar' ? 'الرمز يجب أن يكون 4 أرقام.' : 'PIN must be exactly 4 digits.');
      return;
    }
    onUpdateSettings({ adminPin: pinDraft });
    setPinDraft('');
    setPinSavedMsg(lang === 'ar' ? 'تم تحديث رمز الدخول السري بنجاح.' : 'Secret PIN updated.');
    window.setTimeout(() => setPinSavedMsg(null), 2500);
  };

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(null), 2200);
  };

  // --- LOCK SCREEN (iOS Passcode Style) ---
  if (!isUnlocked) {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];
    return (
      <PageTransition>
        <div className="min-h-[100svh] bg-[var(--bg-page)] text-[var(--ink-primary)] pt-24 pb-28 px-4 flex flex-col items-center justify-center transition-colors duration-300">
          <div className="w-full max-w-sm ios-card p-8 flex flex-col items-center text-center">
            <img
              src={BRAND_ASSETS.mark}
              alt={UI.brandFull[lang]}
              className="w-14 h-14 object-contain mb-4"
              draggable={false}
            />
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-brass)] mb-1">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'بوابة الإدارة الخاصة' : 'Private Console'}</span>
            </div>
            <h1 className="font-display text-2xl font-bold">
              {lang === 'ar' ? 'أدخل رمز المرور' : 'Enter Passcode'}
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {lang === 'ar'
                ? 'مخصص لمدير مطعم وكافيه التوليب فقط'
                : 'Authorized Al Tulip management only'}
            </p>

            {/* 4 Passcode Dots */}
            <motion.div
              animate={pinError ? { x: [-10, 10, -7, 7, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.42 }}
              className="mt-7 mb-8 flex items-center justify-center gap-4"
              aria-label={`Entered ${pinInput.length} of 4 digits`}
            >
              {[0, 1, 2, 3].map((idx) => {
                const filled = idx < pinInput.length;
                return (
                  <span
                    key={idx}
                    className={`w-3.5 h-3.5 rounded-full border transition-all duration-150 ${
                      pinError
                        ? 'bg-[var(--accent-red)] border-[var(--accent-red)] scale-110'
                        : filled
                          ? 'bg-[var(--accent-brass)] border-[var(--accent-brass)] scale-110'
                          : 'border-[var(--rule-strong)] bg-transparent'
                    }`}
                  />
                );
              })}
            </motion.div>

            {/* iOS Numeric Keypad */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-[260px]" dir="ltr">
              {keys.map((key, idx) => {
                if (key === '') return <div key={`empty-${idx}`} />;
                if (key === 'del') {
                  return (
                    <button
                      key="del"
                      type="button"
                      onClick={() => setPinInput((p) => p.slice(0, -1))}
                      aria-label="Backspace"
                      className="h-16 rounded-full inline-flex items-center justify-center text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-2)] cursor-pointer ios-press"
                    >
                      <Delete className="w-5 h-5" />
                    </button>
                  );
                }
                return (
                  <button
                    key={key}
                    type="button"
                    data-testid={`pin-key-${key}`}
                    onClick={() => {
                      playSoftTap(settings.soundEnabled);
                      setPinInput((p) => (p.length < 4 ? p + key : p));
                    }}
                    className="h-16 w-16 mx-auto rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-hover)] border border-[var(--rule)] text-2xl font-semibold tabular-nums inline-flex items-center justify-center cursor-pointer ios-press"
                  >
                    {key}
                  </button>
                );
              })}
            </div>

            {pinError && (
              <p role="alert" className="mt-5 text-xs font-semibold text-[var(--accent-red)]">
                {lang === 'ar' ? 'رمز الدخول غير صحيح' : 'Incorrect passcode'}
              </p>
            )}

            <button
              type="button"
              onClick={onBackToSite}
              className="mt-8 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'العودة إلى الموقع' : 'Return to site'}</span>
            </button>
          </div>
        </div>
      </PageTransition>
    );
  }

  // --- UNLOCKED MANAGER CONSOLE ---
  const tabs: { id: AdminTab; ar: string; en: string; Icon: typeof LayoutDashboard }[] = [
    { id: 'overview', ar: 'نظرة عامة', en: 'Overview', Icon: LayoutDashboard },
    { id: 'menu', ar: 'القائمة', en: 'Menu', Icon: UtensilsCrossed },
    { id: 'reservations', ar: 'الحجوزات', en: 'Bookings', Icon: CalendarCheck },
    { id: 'orders', ar: 'الطلبات', en: 'Orders', Icon: ClipboardList },
    { id: 'settings', ar: 'الإعدادات', en: 'Settings', Icon: Settings },
  ];

  const currency = UI.currency[lang];

  return (
    <PageTransition>
      <div className="min-h-[100svh] bg-[var(--bg-page)] text-[var(--ink-primary)] pt-24 md:pt-28 pb-28 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
          {/* Header */}
          <div className="ios-card p-5 md:p-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={BRAND_ASSETS.mark}
                alt=""
                className="w-10 h-10 object-contain shrink-0"
                draggable={false}
              />
              <div>
                <p className="text-xs font-medium text-[var(--accent-brass)]">
                  {lang === 'ar' ? 'لوحة الإدارة اليومية · وضع المسؤول' : 'Manager Operations Console'}
                </p>
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  {UI.brandFull[lang]}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {savedNotice && (
                <span className="text-xs font-semibold text-[#34C759] px-3 py-1.5 rounded-full bg-[#34C759]/12">
                  {savedNotice}
                </span>
              )}
              <button
                type="button"
                onClick={onLockAndExit}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-full bg-[var(--bg-surface-2)] hover:bg-[var(--accent-garnet)] hover:text-white border border-[var(--rule)] cursor-pointer ios-press"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'قفل والخروج' : 'Lock & Exit'}</span>
              </button>
            </div>
          </div>

          {/* iOS Segmented Tab Bar */}
          <div className="flex items-center gap-1.5 p-1.5 ios-inset overflow-x-auto no-scrollbar">
            {tabs.map(({ id, ar, en, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`relative flex-1 min-w-[96px] py-2.5 px-3 text-xs md:text-sm font-semibold rounded-[12px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                    active ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="adminTabThumb"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 bg-[var(--bg-surface)] border border-[var(--rule)] rounded-[12px] shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">{lang === 'ar' ? ar : en}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="ios-card p-5">
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {lang === 'ar' ? 'الأصناف المتاحة' : 'Available Dishes'}
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold tabular-nums">
                      {metrics.availableDishes}
                      <span className="text-sm font-normal text-[var(--ink-secondary)] ms-1.5">
                        / {metrics.totalDishes}
                      </span>
                    </p>
                  </div>

                  <div className="ios-card p-5">
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {lang === 'ar' ? 'الحجوزات النشطة' : 'Active Bookings'}
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold tabular-nums">
                      {metrics.activeReservations}
                    </p>
                  </div>

                  <div className="ios-card p-5">
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {lang === 'ar' ? 'الطلبات المسجلة' : 'Logged Orders'}
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold tabular-nums">
                      {metrics.ordersCount}
                    </p>
                    <p className="mt-1 text-xs text-[var(--accent-brass)] tabular-nums">
                      {metrics.confirmedRevenue} {currency}
                    </p>
                  </div>

                  <div className="ios-card p-5">
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {lang === 'ar' ? 'تقييم Google' : 'Rating'}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 font-display text-3xl font-bold tabular-nums">
                      <Star className="w-5 h-5 fill-[var(--accent-brass)] text-[var(--accent-brass)]" />
                      {ratingAverage.toFixed(1)}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)] tabular-nums">
                      {ratingCount} {lang === 'ar' ? 'مراجعة' : 'reviews'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="ios-card p-6 space-y-4">
                    <h2 className="font-display text-xl font-bold">
                      {lang === 'ar' ? 'حالة المطعم المباشرة' : 'Live Store Status'}
                    </h2>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'auto', ar: 'تلقائي (٩ص-٢ص)', en: 'Auto' },
                          { id: 'open', ar: 'مفتوح الآن', en: 'Force Open' },
                          { id: 'closed', ar: 'مغلق مؤقتاً', en: 'Closed' },
                        ] as { id: StoreStatusOverride; ar: string; en: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            onUpdateSettings({ statusOverride: opt.id });
                            flashNotice(lang === 'ar' ? 'تم تحديث الحالة' : 'Status saved');
                          }}
                          className={`py-2.5 px-2 text-xs font-semibold rounded-[12px] border cursor-pointer ios-press ${
                            settings.statusOverride === opt.id
                              ? 'bg-[var(--accent-garnet)] text-white border-[var(--accent-garnet)]'
                              : 'bg-[var(--bg-surface-2)] text-[var(--ink-primary)] border-[var(--rule)]'
                          }`}
                        >
                          {lang === 'ar' ? opt.ar : opt.en}
                        </button>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[var(--rule)] space-y-2">
                      <label htmlFor="admin-announcement" className="block text-xs font-semibold">
                        {lang === 'ar'
                          ? 'رسالة شريط التنبيه بالرئيسية (اتركه فارغاً لإخفائه)'
                          : 'Home Banner Announcement (optional)'}
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="admin-announcement"
                          type="text"
                          value={announcementDraft}
                          onChange={(e) => setAnnouncementDraft(e.target.value)}
                          placeholder={lang === 'ar' ? 'مثال: خصم ١٥٪ على المشويات حتى ٥ مساءً' : 'e.g. Live acoustic night Friday at 9 PM'}
                          className="flex-1 px-3.5 py-2 ios-input text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings({ announcement: announcementDraft.trim() });
                            flashNotice(lang === 'ar' ? 'تم الحفظ' : 'Saved');
                          }}
                          className="px-4 py-2 text-xs font-semibold bg-[var(--accent-brass)] text-[#0A0D0C] rounded-[12px] cursor-pointer ios-press shrink-0"
                        >
                          {lang === 'ar' ? 'حفظ' : 'Save'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="ios-card p-6">
                    <h2 className="font-display text-xl font-bold mb-3">
                      {lang === 'ar' ? 'آخر الحجوزات والطلبات' : 'Recent Activity'}
                    </h2>
                    {reservations.length === 0 && orders.length === 0 ? (
                      <p className="text-sm text-[var(--ink-secondary)]">
                        {lang === 'ar'
                          ? 'أي حجز طاولة أو طلب واتساب من الموقع سيظهر هنا مباشرة.'
                          : 'New table bookings and WhatsApp orders will appear here automatically.'}
                      </p>
                    ) : (
                      <div className="divide-y divide-[var(--rule)] text-sm">
                        {orders.slice(0, 3).map((ord) => (
                          <div key={ord.id} className="py-2.5 flex items-center justify-between gap-2">
                            <span className="truncate">
                              <strong className="me-1.5 text-[var(--accent-brass)] font-mono text-xs">{ord.code}</strong>
                              {ord.customerName}
                            </span>
                            <span className="tabular-nums font-semibold shrink-0">
                              {ord.totalEgp} {currency}
                            </span>
                          </div>
                        ))}
                        {reservations.slice(0, 3).map((res) => (
                          <div key={res.id} className="py-2.5 flex items-center justify-between gap-2">
                            <span className="truncate">
                              <strong className="me-1.5 text-[var(--accent-brass)] font-mono text-xs">{res.code}</strong>
                              {res.guestName} · {res.guests} {lang === 'ar' ? 'ضيوف' : 'guests'}
                            </span>
                            <span className="text-xs text-[var(--ink-secondary)] shrink-0">
                              {res.timeSlot}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'menu' && (
              <motion.div
                key="menu"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <input
                    type="search"
                    value={menuQuery}
                    onChange={(e) => setMenuQuery(e.target.value)}
                    placeholder={lang === 'ar' ? 'ابحث لتعديل صنف أو سعر...' : 'Search menu items...'}
                    className="w-full sm:w-80 px-4 py-2.5 ios-input text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setAddDishOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-white rounded-full cursor-pointer ios-press"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'إضافة صنف جديد' : 'Add Dish'}</span>
                  </button>
                </div>

                <div className="ios-card divide-y divide-[var(--rule)] overflow-hidden">
                  {filteredMenu.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm md:text-base font-bold truncate">
                          {tText(item.name, lang)}
                          {item.isSoldOut && (
                            <span className="ms-2 text-[11px] font-semibold text-[var(--accent-red)]">
                              ({UI.menu.soldOut[lang]})
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)] mt-0.5 truncate">
                          {item.category} · {item.prepMinutes ?? 15} {UI.menu.minutes[lang]}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <div className="inline-flex items-center gap-1.5">
                          <label htmlFor={`price-${item.id}`} className="sr-only">
                            Price for {item.name.en}
                          </label>
                          <input
                            id={`price-${item.id}`}
                            type="number"
                            min={1}
                            value={item.priceEgp}
                            onChange={(e) => {
                              const next = Number(e.target.value);
                              if (!Number.isNaN(next) && next > 0) {
                                onUpdateMenuItem(item.id, { priceEgp: Math.round(next) });
                              }
                            }}
                            className="w-20 px-2.5 py-1.5 ios-input text-xs font-bold tabular-nums text-center"
                          />
                          <span className="text-xs text-[var(--ink-secondary)]">{currency}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMenuItem(item.id, { isSignature: !item.isSignature })
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ios-press ${
                            item.isSignature
                              ? 'bg-[var(--accent-brass-soft)] text-[var(--accent-brass)] border-[var(--accent-brass)]/40'
                              : 'bg-[var(--bg-surface-2)] text-[var(--ink-secondary)] border-[var(--rule)]'
                          }`}
                        >
                          {lang === 'ar' ? 'مميز' : 'Star'}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMenuItem(item.id, { isSoldOut: !item.isSoldOut })
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ios-press ${
                            item.isSoldOut
                              ? 'bg-[var(--accent-red)]/15 text-[var(--accent-red)] border-[var(--accent-red)]/40'
                              : 'bg-[#34C759]/15 text-[#34C759] border-[#34C759]/35'
                          }`}
                        >
                          {item.isSoldOut
                            ? lang === 'ar' ? 'نفد' : 'Out'
                            : lang === 'ar' ? 'متاح' : 'In Stock'}
                        </button>

                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => onDeleteMenuItem(item.id)}
                            aria-label={`Delete ${item.name.en}`}
                            className="p-2 text-[var(--ink-secondary)] hover:text-[var(--accent-red)] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'reservations' && (
              <motion.div
                key="reservations"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="ios-card divide-y divide-[var(--rule)] overflow-hidden"
              >
                {reservations.length === 0 ? (
                  <p className="p-10 text-center text-sm text-[var(--ink-secondary)]">
                    {lang === 'ar' ? 'لا توجد حجوزات حتى الآن.' : 'No reservations recorded yet.'}
                  </p>
                ) : (
                  reservations.map((res) => (
                    <div
                      key={res.id}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-bold flex flex-wrap items-center gap-2">
                          <span>{res.guestName}</span>
                          <span dir="ltr" className="font-mono text-xs text-[var(--accent-brass)]">
                            {res.code}
                          </span>
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                              res.status === 'confirmed'
                                ? 'bg-[#34C759]/15 text-[#34C759]'
                                : res.status === 'cancelled'
                                  ? 'bg-[var(--accent-red)]/15 text-[var(--accent-red)]'
                                  : 'bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                            }`}
                          >
                            {res.status === 'confirmed'
                              ? lang === 'ar' ? 'مؤكد' : 'Confirmed'
                              : res.status === 'cancelled'
                                ? lang === 'ar' ? 'ملغي' : 'Cancelled'
                                : lang === 'ar' ? 'قيد المراجعة' : 'Pending'}
                          </span>
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)] mt-1 tabular-nums">
                          {res.date} · {res.timeSlot} · {res.guests} {lang === 'ar' ? 'ضيوف' : 'guests'} · {ZONE_LABELS[res.zone][lang]} · <span dir="ltr">{res.phone}</span>
                        </p>
                        {res.note && (
                          <p className="text-xs text-[var(--accent-brass)] mt-1">{res.note}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`https://wa.me/${res.phone.replace(/\D/g, '').startsWith('20') ? res.phone.replace(/\D/g, '') : `20${res.phone.replace(/\D/g, '').replace(/^0/, '')}`}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-[var(--bg-surface-2)] hover:text-[#34C759]"
                          aria-label="WhatsApp guest"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onUpdateReservationStatus(res.id, 'confirmed')}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#34C759]/15 text-[#34C759] hover:bg-[#34C759]/25 cursor-pointer ios-press inline-flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'تأكيد' : 'Confirm'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateReservationStatus(res.id, 'cancelled')}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface-2)] text-[var(--ink-secondary)] hover:text-[var(--accent-red)] cursor-pointer ios-press"
                        >
                          {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReservation(res.id)}
                          aria-label={`Delete ${res.code}`}
                          className="p-2 text-[var(--ink-secondary)] hover:text-[var(--accent-red)] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="ios-card divide-y divide-[var(--rule)] overflow-hidden"
              >
                {orders.length === 0 ? (
                  <p className="p-10 text-center text-sm text-[var(--ink-secondary)]">
                    {lang === 'ar'
                      ? 'لا توجد طلبات واتساب مسجلة بعد.'
                      : 'No WhatsApp orders logged yet.'}
                  </p>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-bold flex flex-wrap items-center gap-2">
                          <span dir="ltr" className="font-mono text-xs text-[var(--accent-brass)]">
                            {ord.code}
                          </span>
                          <span>{ord.customerName}</span>
                          <span className="text-xs font-normal text-[var(--ink-secondary)]">
                            ({SERVICE_LABELS[ord.serviceMode][lang]})
                          </span>
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)] mt-1">{ord.itemsSummary}</p>
                        <p className="text-xs font-bold mt-1 tabular-nums text-[var(--accent-brass)]">
                          {ord.totalEgp} {currency} · <span dir="ltr" className="font-normal text-[var(--ink-secondary)]">{ord.phone}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label={`Status for ${ord.code}`}
                          value={ord.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(ord.id, e.target.value as OrderStatus)
                          }
                          className="px-3 py-1.5 ios-input text-xs font-semibold"
                        >
                          <option value="new">{lang === 'ar' ? 'جديد' : 'New'}</option>
                          <option value="preparing">{lang === 'ar' ? 'قيد التحضير' : 'Preparing'}</option>
                          <option value="completed">{lang === 'ar' ? 'مكتمل' : 'Completed'}</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => onDeleteOrder(ord.id)}
                          aria-label={`Delete ${ord.code}`}
                          className="p-2 text-[var(--ink-secondary)] hover:text-[var(--accent-red)] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                <div className="ios-card p-6 space-y-5">
                  <h2 className="font-display text-xl font-bold">
                    {lang === 'ar' ? 'تغيير رمز الدخول السري' : 'Change Secret Passcode'}
                  </h2>
                  <form onSubmit={handleSavePin} className="space-y-3">
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      dir="ltr"
                      value={pinDraft}
                      onChange={(e) => setPinDraft(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder={lang === 'ar' ? 'أدخل ٤ أرقام جديدة' : 'New 4-digit PIN'}
                      className="w-full px-4 py-2.5 ios-input text-sm font-mono tracking-widest"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-white rounded-full cursor-pointer ios-press"
                    >
                      {lang === 'ar' ? 'تحديث الرمز' : 'Update PIN'}
                    </button>
                    {pinSavedMsg && (
                      <p className="text-xs font-medium text-[var(--accent-brass)]">{pinSavedMsg}</p>
                    )}
                  </form>

                  <div className="pt-5 border-t border-[var(--rule)] space-y-2.5">
                    <label htmlFor="admin-wa-number" className="block text-sm font-semibold">
                      {lang === 'ar'
                        ? 'رقم واتساب استقبال الطلبات'
                        : 'WhatsApp Orders Number'}
                    </label>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {lang === 'ar'
                        ? 'أدخل الرقم بكود الدولة بدون + (مثال: 201015558777)'
                        : 'Include country code without + (e.g. 201015558777)'}
                    </p>
                    <div className="flex gap-2">
                      <input
                        id="admin-wa-number"
                        type="tel"
                        dir="ltr"
                        value={whatsappDraft}
                        onChange={(e) => setWhatsappDraft(e.target.value.replace(/\D/g, ''))}
                        placeholder="201015558777"
                        className="flex-1 px-4 py-2 ios-input text-sm font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (whatsappDraft.length >= 10) {
                            onUpdateSettings({ whatsappNumber: whatsappDraft });
                            flashNotice(lang === 'ar' ? 'تم حفظ الرقم' : 'Number saved');
                          }
                        }}
                        className="px-4 py-2 text-xs font-semibold bg-[var(--accent-brass)] text-[#0A0D0C] rounded-[12px] cursor-pointer ios-press shrink-0"
                      >
                        {lang === 'ar' ? 'حفظ' : 'Save'}
                      </button>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[var(--rule)] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">
                        {lang === 'ar' ? 'المؤثرات الصوتية والافتتاحية' : 'Opening & UI Sounds'}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {lang === 'ar'
                          ? 'تفعيل صوت الترحيب الهادئ عند فتح الموقع والطلبات.'
                          : 'Enable subtle chimes on intro and order confirmations.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSettings({ soundEnabled: !settings.soundEnabled });
                        flashNotice(
                          !settings.soundEnabled
                            ? lang === 'ar' ? 'تم تفعيل الصوت' : 'Sound on'
                            : lang === 'ar' ? 'تم كتم الصوت' : 'Muted',
                        );
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer ios-press shrink-0 ${
                        settings.soundEnabled
                          ? 'bg-[#34C759]/15 text-[#34C759] border-[#34C759]/35'
                          : 'bg-[var(--bg-surface-2)] text-[var(--ink-secondary)] border-[var(--rule)]'
                      }`}
                    >
                      {settings.soundEnabled
                        ? lang === 'ar' ? 'مفعّل' : 'On'
                        : lang === 'ar' ? 'مكتوم' : 'Off'}
                    </button>
                  </div>

                  <div className="pt-5 border-t border-[var(--rule)] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">
                        {lang === 'ar' ? 'إعادة ضبط البيانات التجريبية' : 'Reset Demo Data'}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {lang === 'ar'
                          ? 'يعيد القائمة والتقييمات والرمز إلى الإعداد الأصلي.'
                          : 'Restores menu, reviews, and settings to defaults.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onResetAllData();
                        flashNotice(lang === 'ar' ? 'تمت الإعادة' : 'Reset done');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-[var(--bg-surface-2)] text-[var(--accent-red)] border border-[var(--rule)] cursor-pointer ios-press shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'إعادة' : 'Reset'}</span>
                    </button>
                  </div>

                  <p className="text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--rule)]">
                    {RESTAURANT_INFO.address[lang === 'ar' ? 'ar' : 'en']} · {RESTAURANT_INFO.phoneDisplay}
                  </p>
                </div>

                <div className="ios-card p-6">
                  <h2 className="font-display text-xl font-bold mb-4">
                    {lang === 'ar' ? 'إدارة المراجعات' : 'Moderate Reviews'}
                  </h2>
                  <div className="divide-y divide-[var(--rule)]">
                    {reviews.map((rev) => (
                      <div key={rev.id} className="py-3 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold">
                            {rev.author} <span className="text-xs text-[var(--accent-brass)]">({rev.rating}★)</span>
                          </p>
                          <p className="text-xs text-[var(--ink-secondary)] mt-0.5 line-clamp-2">
                            {rev.comment}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteReview(rev.id)}
                          aria-label={`Delete review by ${rev.author}`}
                          className="p-2 text-[var(--ink-secondary)] hover:text-[var(--accent-red)] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Dish Sheet */}
      <AnimatePresence>
        {addDishOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'إضافة صنف جديد' : 'Add Dish'}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddDishOpen(false)}
              className="absolute inset-0 bg-black/68 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="relative w-full md:max-w-md bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--rule)] rounded-t-[28px] md:rounded-[24px] p-6 shadow-2xl safe-pb"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--rule)]">
                <h3 className="font-display text-xl font-bold">
                  {lang === 'ar' ? 'إضافة صنف جديد للقائمة' : 'Add New Dish'}
                </h3>
                <button
                  type="button"
                  onClick={() => setAddDishOpen(false)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full bg-[var(--bg-surface-2)] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleAddDishSubmit} className="mt-4 space-y-3.5">
                <input
                  type="text"
                  value={newNameAr}
                  onChange={(e) => setNewNameAr(e.target.value)}
                  placeholder={lang === 'ar' ? 'اسم الصنف بالعربية' : 'Dish name (Arabic)'}
                  className="w-full px-3.5 py-2.5 ios-input text-sm"
                />
                <input
                  type="text"
                  value={newNameEn}
                  onChange={(e) => setNewNameEn(e.target.value)}
                  placeholder="Dish name (English - optional)"
                  className="w-full px-3.5 py-2.5 ios-input text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as Exclude<MenuCategoryId, 'all'>)
                    }
                    className="px-3.5 py-2.5 ios-input text-sm"
                  >
                    {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {tText(cat.label, lang)}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="Price (EGP)"
                    className="px-3.5 py-2.5 ios-input text-sm tabular-nums"
                  />
                </div>
                <textarea
                  rows={2}
                  value={newDescAr}
                  onChange={(e) => setNewDescAr(e.target.value)}
                  placeholder={lang === 'ar' ? 'وصف مختصر للطبق' : 'Short description'}
                  className="w-full px-3.5 py-2.5 ios-input text-sm resize-none"
                />
                {addDishErr && (
                  <p role="alert" className="text-xs font-medium text-[var(--accent-red)]">
                    {addDishErr}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-white rounded-full cursor-pointer ios-press"
                >
                  {lang === 'ar' ? 'إضافة إلى القائمة الآن' : 'Add to Live Menu'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
