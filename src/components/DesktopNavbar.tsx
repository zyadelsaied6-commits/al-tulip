import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Globe, Moon, ShoppingBag, Sun } from 'lucide-react';
import { BRAND_ASSETS } from '../data/restaurantData';
import { LANGUAGE_OPTIONS, UI } from '../data/i18n';
import type { Language, PageRoute, ThemeMode } from '../types/restaurant';

interface DesktopNavbarProps {
  lang: Language;
  theme: ThemeMode;
  activeRoute: PageRoute;
  cartCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
  onSelectLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  onSecretTap: () => void;
}

const NAV_ROUTES: { route: Exclude<PageRoute, 'admin'>; key: keyof typeof UI.nav }[] = [
  { route: 'home', key: 'home' },
  { route: 'menu', key: 'menu' },
  { route: 'reserve', key: 'reserve' },
  { route: 'about', key: 'about' },
  { route: 'contact', key: 'contact' },
];

export function DesktopNavbar({
  lang,
  theme,
  activeRoute,
  cartCount,
  onNavigate,
  onOpenCart,
  onSelectLanguage,
  onToggleTheme,
  onSecretTap,
}: DesktopNavbarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (langContainerRef.current && !langContainerRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const currentLangOpt = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  return (
    <header className="fixed top-0 inset-x-0 z-40 ios-nav-glass safe-pt transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 md:h-[68px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Official Al Tulip mark + wordmark (5 rapid taps opens secret manager gate) */}
        <button
          type="button"
          onClick={() => {
            onSecretTap();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer ios-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brass)] rounded-xl py-1 px-1"
          aria-label={UI.brandFull[lang]}
        >
          <img
            src={BRAND_ASSETS.mark}
            alt=""
            className="w-7 h-7 object-contain shrink-0 select-none"
            draggable={false}
          />
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[var(--ink-primary)]">
            {UI.brand[lang]}
          </span>
        </button>

        {/* Zone 2: Clean 5-page desktop navigation with iOS segmented underline */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[var(--bg-surface-2)]/80 border border-[var(--rule)]"
        >
          {NAV_ROUTES.map(({ route, key }) => {
            const active = activeRoute === route;
            return (
              <button
                key={route}
                type="button"
                onClick={() => onNavigate(route)}
                aria-current={active ? 'page' : undefined}
                className={`relative px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brass)] ${
                  active
                    ? 'text-[var(--ink-primary)] font-semibold'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="desktopNavSegment"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--bg-surface)] border border-[var(--rule)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{UI.nav[key][lang]}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: iOS Theme toggle + 4-language picker + Order pill */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? UI.nav.themeLight[lang] : UI.nav.themeDark[lang]}
            title={theme === 'dark' ? UI.nav.themeLight[lang] : UI.nav.themeDark[lang]}
            data-testid="theme-toggle-btn"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-hover)] text-[var(--ink-primary)] border border-[var(--rule)] cursor-pointer ios-press"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--accent-brass)]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--ink-primary)]" aria-hidden="true" />
            )}
          </button>

          <div ref={langContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((open) => !open)}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label={UI.nav.language[lang]}
              data-testid="lang-menu-btn"
              className="h-9 px-3 rounded-full inline-flex items-center gap-1.5 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-hover)] text-[var(--ink-primary)] border border-[var(--rule)] text-xs font-semibold cursor-pointer ios-press whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--accent-brass)] shrink-0" aria-hidden="true" />
              <span>{currentLangOpt.shortLabel}</span>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute top-11 min-w-[168px] p-1.5 rounded-[18px] ios-glass z-50 ${
                    lang === 'ar' ? 'left-0' : 'right-0'
                  }`}
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          onSelectLanguage(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2.5 rounded-[12px] flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--accent-brass-soft)] text-[var(--ink-primary)] font-semibold'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span className="whitespace-nowrap">{opt.nativeLabel}</span>
                        {selected && (
                          <Check className="w-4 h-4 text-[var(--accent-brass)] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${UI.nav.order[lang]} (${cartCount})`}
            className="h-9 inline-flex items-center gap-1.5 md:gap-2 px-3.5 md:px-4 text-xs md:text-sm font-semibold text-[var(--ink-on-accent)] bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] rounded-full whitespace-nowrap shrink-0 cursor-pointer ios-press shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{UI.nav.order[lang]}</span>
            <span data-testid="navbar-cart-count" className="tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
