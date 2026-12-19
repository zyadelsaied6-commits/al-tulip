import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  Trash2,
  Users,
} from 'lucide-react';
import {
  RESERVATION_TIME_SLOTS,
  RESTAURANT_INFO,
  SEATING_ZONES,
} from '../data/restaurantData';
import { UI, ZONE_LABELS, tText } from '../data/i18n';
import type {
  Language,
  ReservationRecord,
  SeatingZone,
} from '../types/restaurant';
import {
  buildWhatsAppReservationText,
  generateReservationCode,
  validateReservationInput,
} from '../utils/orderUtils';
import { LUXURY_EASE, PageTransition } from '../components/PageTransition';

interface ReservePageProps {
  lang: Language;
  whatsappNumber?: string;
  reservations: ReservationRecord[];
  onCreateReservation: (record: ReservationRecord) => void;
  onCancelReservation: (id: string) => void;
}

export function ReservePage({
  lang,
  whatsappNumber,
  reservations,
  onCreateReservation,
  onCancelReservation,
}: ReservePageProps) {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState<string>('9:00 م');
  const [guests, setGuests] = useState(4);
  const [zone, setZone] = useState<SeatingZone>('main_hall');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr = validateReservationInput(
      guestName,
      phone,
      date,
      timeSlot,
      guests,
      lang,
    );
    if (validationErr) {
      setError(validationErr);
      return;
    }

    const record: ReservationRecord = {
      id: `res-${Date.now()}`,
      code: generateReservationCode(Date.now()),
      guestName: guestName.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      guests,
      zone,
      note: note.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setError(null);
    onCreateReservation(record);
    setConfirmed(record);
    setGuestName('');
    setPhone('');
    setNote('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <PageTransition>
      <div className="bg-[var(--bg-page)] text-[var(--ink-primary)] pt-24 md:pt-28 pb-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl pb-8 border-b border-[var(--rule)]">
            <p className="text-xs md:text-sm font-medium text-[var(--accent-brass)] mb-1.5">
              {UI.reserve.eyebrow[lang]}
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
              {UI.reserve.title[lang]}
            </h1>
            <p className="mt-2.5 text-sm md:text-base text-[var(--ink-secondary)]">
              {UI.reserve.subtitle[lang]}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Form / Pass */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {confirmed ? (
                  <motion.div
                    key="pass"
                    initial={{ opacity: 0, scale: 0.97, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    data-testid="reservation-confirmation"
                    className="bg-[#111614] text-[#F5F3EE] border border-[#D1AE62]/30 p-7 md:p-10 rounded-[26px] shadow-2xl space-y-6"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-6">
                      <div>
                        <p className="inline-flex items-center gap-2 text-xs font-medium text-[#D1AE62] mb-2">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>{UI.reserve.passReady[lang]}</span>
                        </p>
                        <h2 className="font-display text-2xl md:text-3xl font-bold">
                          {confirmed.guestName}
                        </h2>
                      </div>
                      <span
                        dir="ltr"
                        className="font-mono text-lg font-bold text-[#D1AE62] tabular-nums"
                      >
                        {confirmed.code}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-[#A4ABA7]">{UI.reserve.date[lang]}</p>
                        <p className="mt-1 font-semibold tabular-nums" dir="ltr">{confirmed.date}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#A4ABA7]">{UI.reserve.time[lang]}</p>
                        <p className="mt-1 font-semibold tabular-nums">{confirmed.timeSlot}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#A4ABA7]">{UI.reserve.guests[lang]}</p>
                        <p className="mt-1 font-semibold tabular-nums">{confirmed.guests}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#A4ABA7]">{UI.reserve.area[lang]}</p>
                        <p className="mt-1 font-semibold">{ZONE_LABELS[confirmed.zone][lang]}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/12">
                      <a
                        href={`https://wa.me/${(whatsappNumber || RESTAURANT_INFO.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
                          buildWhatsAppReservationText(confirmed, lang),
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#992E42] hover:bg-[#7F2436] text-white rounded-full ios-press"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{UI.reserve.whatsapp[lang]}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setConfirmed(null)}
                        className="px-5 py-3 text-sm font-medium text-[#A4ABA7] hover:text-white cursor-pointer"
                      >
                        {UI.reserve.newBooking[lang]}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="ios-card p-6 md:p-8 space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="res-date" className="block text-xs font-semibold mb-2">
                          {UI.reserve.date[lang]}
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          min={todayIso}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 ios-input text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="res-guests" className="block text-xs font-semibold mb-2">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[var(--accent-brass)]" aria-hidden="true" />
                            {UI.reserve.guests[lang]}
                          </span>
                        </label>
                        <select
                          id="res-guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full px-3.5 py-2.5 ios-input text-sm"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                            <option key={n} value={n}>
                              {n} {lang === 'ar' ? (n === 1 ? 'شخص' : 'أشخاص') : UI.reserve.guests[lang]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold mb-2 inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[var(--accent-brass)]" aria-hidden="true" />
                        <span>{UI.reserve.time[lang]}</span>
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {RESERVATION_TIME_SLOTS.map((slot) => {
                          const active = timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`py-2.5 px-2 text-xs font-semibold rounded-[12px] border cursor-pointer tabular-nums whitespace-nowrap ios-press ${
                                active
                                  ? 'bg-[var(--accent-garnet)] text-white border-[var(--accent-garnet)]'
                                  : 'bg-[var(--bg-surface-2)] text-[var(--ink-primary)] border-[var(--rule)] hover:border-[var(--accent-brass)]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold mb-2">{UI.reserve.area[lang]}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {SEATING_ZONES.map((item) => {
                          const active = zone === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setZone(item.id)}
                              className={`p-3.5 text-start rounded-[16px] border cursor-pointer ios-press ${
                                active
                                  ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)]'
                                  : 'border-[var(--rule)] bg-[var(--bg-surface-2)] hover:border-[var(--rule-strong)]'
                              }`}
                            >
                              <p className="text-sm font-bold">{ZONE_LABELS[item.id][lang]}</p>
                              <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                                {tText(item.desc, lang)}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--rule)]">
                      <div>
                        <label htmlFor="res-name" className="block text-xs font-semibold mb-1.5">
                          {UI.reserve.name[lang]}
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder={lang === 'ar' ? 'مثال: محمود السيد' : 'Full name'}
                          className="w-full px-3.5 py-2.5 ios-input text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="res-phone" className="block text-xs font-semibold mb-1.5">
                          {UI.reserve.phone[lang]}
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="010 15558777"
                          className="w-full px-3.5 py-2.5 ios-input text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="res-note" className="block text-xs font-semibold mb-1.5">
                        {UI.reserve.note[lang]}
                      </label>
                      <input
                        id="res-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: عيد ميلاد، طاولة هادئة...' : 'e.g. Birthday, quiet corner...'}
                        className="w-full px-3.5 py-2.5 ios-input text-sm"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[var(--accent-red)]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 text-sm md:text-base font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-[var(--ink-on-accent)] rounded-full inline-flex items-center justify-center gap-2 cursor-pointer ios-press"
                    >
                      <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                      <span>{UI.reserve.submit[lang]}</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Saved Bookings */}
            <div className="lg:col-span-5 space-y-6">
              <div className="ios-card p-6">
                <h2 className="font-display text-xl font-bold">{UI.reserve.saved[lang]}</h2>

                {reservations.length === 0 ? (
                  <p className="mt-3 text-sm text-[var(--ink-secondary)]">{UI.reserve.noSaved[lang]}</p>
                ) : (
                  <div className="mt-4 divide-y divide-[var(--rule)]">
                    {reservations.map((res) => (
                      <div key={res.id} className="py-3.5 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold flex flex-wrap items-center gap-2">
                            <span>{res.guestName}</span>
                            <span dir="ltr" className="text-xs font-mono text-[var(--accent-brass)]">
                              {res.code}
                            </span>
                            {res.status === 'confirmed' && (
                              <span className="text-[11px] font-medium text-[#34C759]">
                                {lang === 'ar' ? 'مؤكد' : 'Confirmed'}
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-[var(--ink-secondary)] mt-1 tabular-nums">
                            {res.date} · {res.timeSlot} · {res.guests}{' '}
                            {lang === 'ar' ? 'ضيوف' : 'guests'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelReservation(res.id)}
                          aria-label={`Cancel ${res.code}`}
                          className="p-2 text-[var(--ink-secondary)] hover:text-[var(--accent-red)] cursor-pointer ios-press"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="ios-card p-5 text-xs md:text-sm text-[var(--ink-secondary)] leading-relaxed">
                <p className="font-semibold text-[var(--ink-primary)] mb-1">
                  {lang === 'ar' ? 'سياسة الحجز المسبق' : 'Booking Note'}
                </p>
                <p>
                  {lang === 'ar'
                    ? 'الاحتفاظ بالطاولة لمدة 20 دقيقة من الموعد المحدد. للحفلات والمجموعات فوق 12 شخصاً يرجى الاتصال المباشر على 010 15558777.'
                    : 'Tables are held for 20 minutes past the reservation time. For groups larger than 12, please call 010 15558777 directly.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
