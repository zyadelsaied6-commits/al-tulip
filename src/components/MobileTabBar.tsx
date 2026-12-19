import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Compass,
  Home,
  Phone,
  UtensilsCrossed,
} from 'lucide-react';
import { UI } from '../data/i18n';
import type { Language, PageRoute } from '../types/restaurant';

interface MobileTabBarProps {
  lang: Language;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const TABS: {
  route: Exclude<PageRoute, 'admin'>;
  key: 'home' | 'menu' | 'reserveShort' | 'aboutShort' | 'contactShort';
  Icon: typeof Home;
}[] = [
  { route: 'home', key: 'home', Icon: Home },
  { route: 'menu', key: 'menu', Icon: UtensilsCrossed },
  { route: 'reserve', key: 'reserveShort', Icon: CalendarCheck },
  { route: 'about', key: 'aboutShort', Icon: Compass },
  { route: 'contact', key: 'contactShort', Icon: Phone },
];

export function MobileTabBar({ lang, activeRoute, onNavigate }: MobileTabBarProps) {
  return (
    <nav
      aria-label={lang === 'ar' ? 'شريط التنقل السفلي' : 'Mobile navigation bar'}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 safe-pb pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-md h-[64px] rounded-[26px] ios-tabbar-glass px-1.5 flex items-center justify-between">
        {TABS.map(({ route, key, Icon }) => {
          const active = activeRoute === route;
          return (
            <button
              key={route}
              type="button"
              onClick={() => onNavigate(route)}
              aria-current={active ? 'page' : undefined}
              className="relative flex-1 h-12 flex flex-col items-center justify-center gap-0.5 rounded-[20px] cursor-pointer ios-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brass)]"
            >
              {active && (
                <motion.span
                  layoutId="iosTabPill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 bg-[var(--accent-brass-soft)] rounded-[20px]"
                />
              )}
              <Icon
                className={`relative z-10 w-[19px] h-[19px] transition-colors ${
                  active ? 'text-[var(--accent-brass)]' : 'text-[var(--ink-secondary)]'
                }`}
                strokeWidth={active ? 2.25 : 1.75}
                aria-hidden="true"
              />
              <span
                className={`relative z-10 text-[10px] leading-none whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[var(--ink-primary)] font-semibold'
                    : 'text-[var(--ink-secondary)]'
                }`}
              >
                {UI.nav[key][lang]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
