import { BRAND_ASSETS, RESTAURANT_INFO } from '../data/restaurantData';
import { LANGUAGE_OPTIONS, UI, tText } from '../data/i18n';
import type { Language, PageRoute } from '../types/restaurant';

interface FooterProps {
  lang: Language;
  whatsappNumber?: string;
  onNavigate: (route: PageRoute) => void;
  onSelectLanguage: (lang: Language) => void;
  onSecretTap: () => void;
  onReplayIntro?: () => void;
}

export function Footer({
  lang,
  whatsappNumber,
  onNavigate,
  onSelectLanguage,
  onSecretTap,
  onReplayIntro,
}: FooterProps) {
  const nav: { route: Exclude<PageRoute, 'admin'>; key: keyof typeof UI.nav }[] = [
    { route: 'home', key: 'home' },
    { route: 'menu', key: 'menu' },
    { route: 'reserve', key: 'reserve' },
    { route: 'about', key: 'about' },
    { route: 'contact', key: 'contact' },
  ];

  return (
    <footer className="bg-[var(--bg-page-alt)] text-[var(--ink-primary)] pt-14 pb-28 md:pb-10 border-t border-[var(--rule)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--rule)]">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onSecretTap}
              className="flex items-center gap-3 mb-3.5 cursor-pointer text-start focus-visible:outline-none"
              aria-label={UI.brandFull[lang]}
            >
              <img
                src={BRAND_ASSETS.mark}
                alt=""
                className="w-8 h-8 object-contain shrink-0"
                draggable={false}
              />
              <span className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                {UI.brandFull[lang]}
              </span>
            </button>
            <p className="text-sm text-[var(--ink-secondary)] max-w-sm leading-relaxed">
              {tText(RESTAURANT_INFO.address, lang)}
            </p>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              {tText(RESTAURANT_INFO.hours, lang)}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-[var(--accent-brass)] mb-2.5">
              {UI.footer.pages[lang]}
            </p>
            {nav.map((link) => (
              <button
                key={link.route}
                type="button"
                onClick={() => onNavigate(link.route)}
                className="block text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                {UI.nav[link.key][lang]}
              </button>
            ))}
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="font-semibold text-[var(--accent-brass)] mb-2.5">
              {UI.footer.connect[lang]}
            </p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="block text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] tabular-nums"
            >
              <span dir="ltr" className="inline-block">
                {RESTAURANT_INFO.phoneDisplay}
              </span>
            </a>
            <a
              href={`https://wa.me/${(whatsappNumber || RESTAURANT_INFO.whatsappNumber).replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              WhatsApp
            </a>
            <a
              href={RESTAURANT_INFO.linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <span dir="ltr" className="inline-block">
                linktr.ee/al.tuliparish
              </span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-secondary)]">
          <div className="flex flex-wrap items-center gap-3">
            <p>
              © {new Date().getFullYear()} {UI.footer.rights[lang]}
            </p>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="text-[var(--accent-brass)] hover:underline cursor-pointer"
              >
                {lang === 'ar' ? 'إعادة الافتتاحية' : 'Replay Intro'}
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onSelectLanguage(opt.code)}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[var(--accent-brass-soft)] text-[var(--ink-primary)] font-semibold'
                    : 'hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.nativeLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
