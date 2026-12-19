import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  Star,
} from 'lucide-react';
import { BRAND_ASSETS, IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { UI, tText } from '../data/i18n';
import type { Language, MenuCategoryId, PageRoute } from '../types/restaurant';
import { LUXURY_EASE, PageTransition } from '../components/PageTransition';

interface HomePageProps {
  lang: Language;
  ratingAverage: number;
  ratingCount: number;
  menuCount: number;
  isOpenNow: boolean;
  announcement: string;
  onNavigate: (route: PageRoute, category?: MenuCategoryId) => void;
}

export function HomePage({
  lang,
  ratingAverage,
  ratingCount,
  menuCount,
  isOpenNow,
  announcement,
  onNavigate,
}: HomePageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const collections: {
    category: MenuCategoryId;
    image: string;
    label: Record<Language, string>;
    title: Record<Language, string>;
    desc: Record<Language, string>;
  }[] = [
    {
      category: 'grills',
      image: IMAGES.mixGrill,
      label: {
        ar: '٠١ · المطبخ والمشويات',
        en: '01 · Charcoal Kitchen',
        fr: '01 · Grillades',
        ru: '01 · Гриль-кухня',
      },
      title: {
        ar: 'ميكس جريل على الفحم',
        en: 'Signature Mix Grill',
        fr: 'Mix Grill Signature',
        ru: 'Фирменный Микс-гриль',
      },
      desc: {
        ar: 'كباب لحم بلدي، كفتة متبلة، وشيش طاووق يقدم مع الطحينة والخبز المشوي.',
        en: 'Beef kebab, spiced kofta, and shish tawook with tahini and warm flatbread.',
        fr: 'Kebab de bœuf, kofta épicée et chich taouk avec tahini et pain chaud.',
        ru: 'Кебаб из говядины, кофта и шиш-таук с тахини и тёплой лепёшкой.',
      },
    },
    {
      category: 'pizza',
      image: IMAGES.fruttiDiMare,
      label: {
        ar: '٠٢ · البيتزا الإيطالية',
        en: '02 · Wood-Fired Pizza',
        fr: '02 · Pizza italienne',
        ru: '02 · Пицца из печи',
      },
      title: {
        ar: 'بيتزا فورتي ديماري',
        en: 'Frutti Di Mare',
        fr: 'Frutti Di Mare',
        ru: 'Пицца Frutti Di Mare',
      },
      desc: {
        ar: 'عجينة مخبوزة على الحجر بثمار البحر الطازجة، صوص طماطم إيطالي وموزاريلا.',
        en: 'Stone-baked sourdough topped with fresh seafood, tomato sauce, and basil.',
        fr: 'Pâte cuite sur pierre aux fruits de mer frais, sauce tomate et basilic.',
        ru: 'Тонкое тесто с морепродуктами, томатным соусом и свежим базиликом.',
      },
    },
    {
      category: 'cafe',
      image: IMAGES.cafeDessert,
      label: {
        ar: '٠٣ · الكافيه والحلويات',
        en: '03 · Café & Patisserie',
        fr: '03 · Café & Desserts',
        ru: '03 · Кафе и десерты',
      },
      title: {
        ar: 'القهوة المختصة والسهرات',
        en: 'Coffee & Evening Desserts',
        fr: 'Café & douceurs du soir',
        ru: 'Кофе и вечерние десерты',
      },
      desc: {
        ar: 'إسبريسو محمص، مشروبات باردة منعشة، ومولتن كيك دافئ يومياً حتى ٢ صباحاً.',
        en: 'Specialty espresso, chilled refreshers, and molten fondant served till 2 AM.',
        fr: 'Espresso de spécialité, boissons fraîches et fondant au chocolat jusqu’à 2h.',
        ru: 'Спешелти-эспрессо, освежающие напитки и шоколадный фондан до 2:00.',
      },
    },
  ];

  return (
    <PageTransition>
      {/* Hero — opens straight to main screen with official Al Tulip brand mark */}
      <section className="relative min-h-[90svh] w-full overflow-hidden bg-[#0A0D0C] flex flex-col justify-end">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={IMAGES.hero}
            alt={UI.brandFull[lang]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center animate-ken-burns"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A0D0C] via-[#0A0D0C]/55 to-[#0A0D0C]/45"
            aria-hidden="true"
          />
          <div
            className={`absolute inset-0 ${
              lang === 'ar'
                ? 'bg-gradient-to-l from-[#0A0D0C]/88 via-[#0A0D0C]/32 to-transparent'
                : 'bg-gradient-to-r from-[#0A0D0C]/88 via-[#0A0D0C]/32 to-transparent'
            }`}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-8 pt-24 pb-24 md:pb-16">
          {announcement.trim() && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-[#D1AE62]/35 text-xs text-[#F5F3EE]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D1AE62]" aria-hidden="true" />
              <span>{announcement}</span>
            </motion.div>
          )}

          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="mb-5 flex flex-wrap items-center gap-4"
            >
              <img
                src={BRAND_ASSETS.fullLogo}
                alt={UI.brandFull[lang]}
                className="h-16 md:h-20 w-auto object-contain select-none"
                draggable={false}
              />
              <div className="flex flex-col gap-1.5">
                <span className="text-xs md:text-sm text-[#F5F3EE]/82">
                  {UI.home.locationChip[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F3EE]/90">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isOpenNow ? 'bg-[#34C759]' : 'bg-[#FF453A]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{isOpenNow ? UI.status.openNow[lang] : UI.status.closedNow[lang]}</span>
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: LUXURY_EASE }}
              className="font-display text-[clamp(2.25rem,5.2vw,4.35rem)] font-bold leading-[1.12] tracking-tight text-[#F5F3EE]"
              style={{ textWrap: 'balance' }}
            >
              {UI.home.heroTitle[lang]}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: LUXURY_EASE }}
              className="mt-4 text-base md:text-lg text-[#F5F3EE]/84 leading-relaxed max-w-xl"
            >
              {UI.home.heroSubtitle[lang]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: LUXURY_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5 md:gap-5"
            >
              <button
                type="button"
                onClick={() => onNavigate('reserve')}
                className="inline-flex items-center gap-2.5 px-6 md:px-7 py-3.5 text-sm md:text-base font-semibold bg-[#992E42] hover:bg-[#7F2436] text-[#F7F4EE] rounded-full cursor-pointer ios-press shadow-lg whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI.home.ctaReserve[lang]}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm md:text-base font-semibold text-[#F5F3EE] bg-white/12 hover:bg-white/20 backdrop-blur-xl border border-white/20 rounded-full cursor-pointer ios-press whitespace-nowrap"
              >
                <span>{UI.home.ctaMenu[lang]}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* iOS Grouped Facts Strip */}
      <section className="bg-[var(--bg-page)] text-[var(--ink-primary)] pt-8 md:pt-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="ios-card p-5 md:p-7 grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            <div className="space-y-1">
              <p className="text-xs text-[var(--ink-secondary)]">{UI.home.statRating[lang]}</p>
              <p className="inline-flex items-center gap-1.5 text-xl md:text-2xl font-bold tabular-nums">
                <Star className="w-4 h-4 fill-[var(--accent-brass)] text-[var(--accent-brass)]" aria-hidden="true" />
                {ratingAverage.toFixed(1)}
                <span className="text-xs font-normal text-[var(--ink-secondary)]">({ratingCount})</span>
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-[var(--ink-secondary)]">{UI.home.statHours[lang]}</p>
              <p className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold tabular-nums">
                <Clock className="w-4 h-4 text-[var(--accent-brass)] shrink-0" aria-hidden="true" />
                <span>{UI.home.statHoursVal[lang]}</span>
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-[var(--ink-secondary)]">{UI.home.statSpend[lang]}</p>
              <p className="text-sm md:text-base font-bold tabular-nums">
                {tText(RESTAURANT_INFO.priceRangeLabel, lang)}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-[var(--ink-secondary)]">{UI.home.statLocation[lang]}</p>
              <p className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold">
                <MapPin className="w-4 h-4 text-[var(--accent-brass)] shrink-0" aria-hidden="true" />
                <span>{UI.home.statLocationVal[lang]}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Portal (iOS Cards) */}
      <section className="bg-[var(--bg-page)] text-[var(--ink-primary)] py-14 md:py-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
            <div>
              <p className="text-xs md:text-sm font-medium text-[var(--accent-brass)] mb-1">
                {UI.home.kitchenLabel[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                {UI.home.kitchenTitle[lang]}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-brass)] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>
                {UI.home.viewAllPrefix[lang]} ({menuCount} {UI.home.dishesWord[lang]})
              </span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7">
            {collections.map((col, idx) => (
              <motion.button
                key={col.category}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                onClick={() => onNavigate('menu', col.category)}
                className="group ios-card p-3 pb-5 text-start flex flex-col cursor-pointer ios-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brass)]"
              >
                <div className="w-full aspect-[4/3] overflow-hidden rounded-[16px] bg-[var(--bg-surface-2)]">
                  <img
                    src={col.image}
                    alt={col.title[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pt-4">
                  <p className="text-xs text-[var(--accent-brass)] font-medium">
                    {col.label[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-xl md:text-2xl font-bold group-hover:text-[var(--accent-brass)] transition-colors">
                    {col.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {col.desc[lang]}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section className="bg-[var(--bg-page)] text-[var(--ink-primary)] pb-16 md:pb-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="ios-card p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-[var(--accent-brass)] mb-2.5">
                {UI.home.fromGoogle[lang]}
              </p>
              <blockquote className="font-display text-xl md:text-3xl font-semibold leading-snug">
                “المكان راقي ونظيف والخدمة ممتازه والاكل تحفه بجد وكل الشكر للويتر ابراهيم الذوق”
              </blockquote>
              <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                Shahd Ahmed · {lang === 'ar' ? 'الجلوس داخل المكان' : 'Dine-in guest'}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-6 py-3 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-[var(--ink-on-accent)] rounded-full cursor-pointer ios-press whitespace-nowrap"
              >
                {UI.home.storyBtn[lang]}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] px-2 py-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                {UI.home.reviewsBtn[lang]}
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
