import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import {
  FRIDAY_BUSYNESS,
  GALLERY_ITEMS,
  WEEKLY_HOURS,
} from '../data/restaurantData';
import { UI, tText } from '../data/i18n';
import type { Language } from '../types/restaurant';
import { LUXURY_EASE, PageTransition } from '../components/PageTransition';

interface AboutPageProps {
  lang: Language;
}

export function AboutPage({ lang }: AboutPageProps) {
  const [selectedHourIdx, setSelectedHourIdx] = useState(5);
  const [lightboxImage, setLightboxImage] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  const selectedSlot = FRIDAY_BUSYNESS[selectedHourIdx];

  return (
    <PageTransition>
      <div className="bg-[var(--bg-page)] text-[var(--ink-primary)] pt-24 md:pt-28 pb-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Editorial Intro */}
          <div className="max-w-3xl pb-12 border-b border-[var(--rule)]">
            <p className="text-xs md:text-sm font-medium text-[var(--accent-brass)] mb-2">
              {UI.about.eyebrow[lang]}
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              {UI.about.title[lang]}
            </h1>
            <p className="mt-5 text-base md:text-lg text-[var(--ink-secondary)] leading-relaxed">
              {UI.about.body[lang]}
            </p>
          </div>

          {/* Photo Gallery */}
          <div className="py-14 border-b border-[var(--rule)]">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[var(--accent-brass)] mb-1">
                  {lang === 'ar' ? 'الأجواء والأطباق' : 'Gallery'}
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold">
                  {UI.about.gallery[lang]}
                </h2>
              </div>
              <span className="text-xs text-[var(--ink-secondary)]">
                {lang === 'ar' ? 'اضغط على أي صورة للتكبير' : 'Tap any photo'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {GALLERY_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: LUXURY_EASE }}
                  onClick={() => setLightboxImage(item)}
                  className="group ios-card p-2.5 pb-4 text-start cursor-pointer ios-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brass)]"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-[15px] bg-[var(--bg-surface-2)]">
                    <img
                      src={item.image}
                      alt={tText(item.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 px-1.5 text-xs text-[var(--ink-secondary)]">
                    <span>{tText(item.category, lang)}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="text-[var(--ink-primary)] font-medium">{tText(item.title, lang)}</span>
                  </p>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Hours & Peak Busyness */}
          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 ios-card p-6">
              <p className="text-xs font-medium text-[var(--accent-brass)] mb-1">
                {lang === 'ar' ? 'جدول المواعيد' : 'Weekly Schedule'}
              </p>
              <h2 className="font-display text-2xl font-bold mb-5">
                {UI.about.hours[lang]}
              </h2>
              <div className="divide-y divide-[var(--rule)]">
                {WEEKLY_HOURS.map((row) => (
                  <div
                    key={row.day.en}
                    className="py-3 flex items-center justify-between text-sm"
                  >
                    <span className="font-semibold">
                      {tText(row.day, lang)}
                      {'isPeak' in row && row.isPeak && (
                        <span className="ms-2 text-xs font-normal text-[var(--accent-brass)]">
                          ({lang === 'ar' ? 'الأكثر إقبالاً' : 'Peak'})
                        </span>
                      )}
                    </span>
                    <span className="tabular-nums text-[var(--ink-secondary)]">
                      {lang === 'ar' ? row.hoursAr : row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 ios-card p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-[var(--rule)]">
                <div>
                  <p className="text-xs font-medium text-[var(--accent-brass)] mb-1">
                    {lang === 'ar' ? 'مؤشر الإشغال · أيام الجمعة' : 'Popular Times · Fridays'}
                  </p>
                  <h3 className="font-display text-2xl font-bold">
                    {UI.about.busyness[lang]}
                  </h3>
                </div>
                <span className="text-xs text-[var(--ink-secondary)]">
                  {lang === 'ar' ? 'اختر أي ساعة' : 'Tap any hour'}
                </span>
              </div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
                className="mt-8 h-56 flex items-end justify-between gap-2 md:gap-4"
                role="group"
                aria-label="Busyness bar chart"
              >
                {FRIDAY_BUSYNESS.map((slot, idx) => {
                  const isSelected = idx === selectedHourIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedHourIdx(idx)}
                      aria-label={`${tText(slot.hourLabel, lang)} — ${slot.level}%`}
                      aria-pressed={isSelected}
                      className="flex-1 h-full flex flex-col justify-end items-center gap-2 group cursor-pointer"
                    >
                      <span
                        className={`text-[11px] tabular-nums ${
                          isSelected
                            ? 'opacity-100 font-bold text-[var(--accent-brass)]'
                            : 'opacity-0 group-hover:opacity-100 text-[var(--ink-secondary)]'
                        }`}
                      >
                        {slot.level}%
                      </span>
                      <div className="w-full h-40 relative bg-[var(--bg-surface-2)] rounded-t-xl overflow-hidden">
                        <motion.div
                          variants={{
                            hidden: { scaleY: 0 },
                            visible: {
                              scaleY: 1,
                              transition: { duration: 0.5, ease: LUXURY_EASE },
                            },
                          }}
                          style={{ height: `${slot.level}%`, transformOrigin: 'bottom' }}
                          className={`absolute bottom-0 inset-x-0 rounded-t-xl transition-colors ${
                            isSelected
                              ? 'bg-[var(--accent-garnet)]'
                              : slot.isCurrent
                                ? 'bg-[var(--accent-brass)]'
                                : 'bg-[var(--ink-muted)]/35 group-hover:bg-[var(--ink-muted)]/60'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-xs whitespace-nowrap tabular-nums ${
                          isSelected ? 'font-bold text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                        }`}
                      >
                        {tText(slot.hourLabel, lang)}
                      </span>
                    </button>
                  );
                })}
              </motion.div>

              <div className="mt-6 pt-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <span className="font-bold tabular-nums">{tText(selectedSlot.hourLabel, lang)}</span>
                  <span className="mx-2 text-[var(--accent-brass)]" aria-hidden="true">·</span>
                  <span className="text-[var(--ink-secondary)]">{tText(selectedSlot.note, lang)}</span>
                </div>
                <span className="text-xs font-semibold tabular-nums text-[var(--accent-brass)]">
                  {selectedSlot.level}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={tText(lightboxImage.title, lang)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="absolute inset-0 bg-black/86 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="relative max-w-4xl w-full"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close"
                className="mb-3 inline-flex items-center gap-1.5 text-sm text-white/85 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
                <span>{lang === 'ar' ? 'إغلاق' : 'Close'}</span>
              </button>
              <img
                src={lightboxImage.image}
                alt={tText(lightboxImage.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full max-h-[76svh] object-contain rounded-[20px]"
              />
              <p className="mt-3 text-sm text-white/90 text-center">
                {tText(lightboxImage.title, lang)}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
