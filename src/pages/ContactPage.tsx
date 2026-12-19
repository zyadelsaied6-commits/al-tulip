import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  PenLine,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { RATING_DISTRIBUTION, RESTAURANT_INFO } from '../data/restaurantData';
import { UI, tText } from '../data/i18n';
import type { InquiryFormState, Language, ReviewItem } from '../types/restaurant';
import { validateReviewInput } from '../utils/orderUtils';
import { LUXURY_EASE, PageTransition } from '../components/PageTransition';

interface ContactPageProps {
  lang: Language;
  whatsappNumber?: string;
  reviews: ReviewItem[];
  ratingAverage: number;
  ratingCount: number;
  onAddReview: (review: ReviewItem) => void;
}

export function ContactPage({
  lang,
  whatsappNumber,
  reviews,
  ratingAverage,
  ratingCount,
  onAddReview,
}: ContactPageProps) {
  const [composerOpen, setComposerOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewErr, setReviewErr] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const [inquiry, setInquiry] = useState<InquiryFormState>({
    name: '',
    phone: '',
    topic: 'events',
    message: '',
  });
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryErr, setInquiryErr] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.linktreeUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateReviewInput(author, comment, rating, lang);
    if (err) {
      setReviewErr(err);
      return;
    }
    onAddReview({
      id: `user-${Date.now()}`,
      author: author.trim(),
      meta: { ar: 'مراجعة مضافة عبر الموقع', en: 'Submitted on website' },
      rating,
      dateLabel: { ar: 'الآن', en: 'Just now' },
      comment: comment.trim(),
      serviceTag: { ar: 'تجربة حديثة', en: 'Recent visit' },
      isUserSubmitted: true,
    });
    setAuthor('');
    setRating(5);
    setComment('');
    setReviewErr(null);
    setComposerOpen(false);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiry.name.trim().length < 2 || inquiry.message.trim().length < 6) {
      setInquiryErr(
        lang === 'ar'
          ? 'يرجى كتابة الاسم ورسالة قصيرة واضحة.'
          : 'Please enter your name and a short message.',
      );
      return;
    }
    setInquiryErr(null);
    setInquirySent(true);
  };

  return (
    <PageTransition>
      <div className="bg-[var(--bg-page)] text-[var(--ink-primary)] pt-24 md:pt-28 pb-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl pb-10 border-b border-[var(--rule)]">
            <p className="text-xs md:text-sm font-medium text-[var(--accent-brass)] mb-1.5">
              {UI.contact.eyebrow[lang]}
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
              {UI.contact.title[lang]}
            </h1>
          </div>

          <div className="py-12 border-b border-[var(--rule)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 ios-card p-6">
              <h2 className="font-display text-2xl font-bold">{UI.contact.directTitle[lang]}</h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                {tText(RESTAURANT_INFO.address, lang)} · {RESTAURANT_INFO.plusCode}
              </p>

              <div className="mt-5 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between text-sm font-medium hover:text-[var(--accent-brass)] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[var(--accent-brass)]" />
                    {lang === 'ar' ? 'الاتجاهات عبر خرائط جوجل' : 'Google Maps Directions'}
                  </span>
                  <ExternalLink className="w-4 h-4 text-[var(--ink-secondary)]" />
                </a>

                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="py-3.5 flex items-center justify-between text-sm font-medium hover:text-[var(--accent-brass)] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[var(--accent-brass)]" />
                    {lang === 'ar' ? 'اتصال مباشر' : 'Call directly'}
                  </span>
                  <span className="tabular-nums text-[var(--ink-secondary)]" dir="ltr">
                    {RESTAURANT_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`https://wa.me/${(whatsappNumber || RESTAURANT_INFO.whatsappNumber).replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between text-sm font-medium hover:text-[var(--accent-brass)] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[var(--accent-brass)]" />
                    {lang === 'ar' ? 'واتساب خدمة العملاء' : 'WhatsApp Support'}
                  </span>
                  <ExternalLink className="w-4 h-4 text-[var(--ink-secondary)]" />
                </a>

                <a
                  href={RESTAURANT_INFO.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between text-sm font-medium hover:text-[var(--accent-brass)] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <ExternalLink className="w-4 h-4 text-[var(--accent-brass)]" />
                    Linktree
                  </span>
                  <span className="text-xs text-[var(--ink-secondary)]" dir="ltr">
                    al.tuliparish
                  </span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-5 inline-flex items-center gap-2 text-xs md:text-sm font-semibold hover:text-[var(--accent-brass)] cursor-pointer ios-press"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent-brass)]" />
                    <span>{lang === 'ar' ? 'تم نسخ الرابط' : 'Link copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'نسخ رابط المشاركة' : 'Copy share link'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="lg:col-span-7 ios-card p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold mb-1.5">
                {UI.contact.inquiryTitle[lang]}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mb-6">
                {lang === 'ar'
                  ? 'لتجهيز حجوزات المجموعات والمناسبات الخاصة أو إرسال ملاحظة للإدارة.'
                  : 'For private gatherings, group reservations, or guest feedback.'}
              </p>

              {inquirySent ? (
                <div className="ios-inset p-5 space-y-3">
                  <p className="text-sm font-bold text-[var(--accent-brass)]">
                    {lang === 'ar' ? 'تم تجهيز رسالتك لإرسالها للإدارة' : 'Inquiry ready to send'}
                  </p>
                  <p className="text-sm">{inquiry.message}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${(whatsappNumber || RESTAURANT_INFO.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
                        `استفسار من الموقع (${inquiry.name}): ${inquiry.message}`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] text-white rounded-full hover:bg-[var(--accent-garnet-hover)] ios-press"
                    >
                      {lang === 'ar' ? 'إرسال عبر واتساب' : 'Send on WhatsApp'}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setInquirySent(false);
                        setInquiry({ name: '', phone: '', topic: 'events', message: '' });
                      }}
                      className="text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      {lang === 'ar' ? 'رسالة جديدة' : 'New message'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inq-name" className="block text-xs font-semibold mb-1.5">
                        {UI.reserve.name[lang]}
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        value={inquiry.name}
                        onChange={(e) => setInquiry((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3.5 py-2.5 ios-input text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-topic" className="block text-xs font-semibold mb-1.5">
                        {lang === 'ar' ? 'نوع الرسالة' : 'Topic'}
                      </label>
                      <select
                        id="inq-topic"
                        value={inquiry.topic}
                        onChange={(e) =>
                          setInquiry((p) => ({
                            ...p,
                            topic: e.target.value as InquiryFormState['topic'],
                          }))
                        }
                        className="w-full px-3.5 py-2.5 ios-input text-sm"
                      >
                        <option value="events">{lang === 'ar' ? 'حجز مناسبة أو مجموعة' : 'Private event / group'}</option>
                        <option value="feedback">{lang === 'ar' ? 'اقتراح أو ملاحظة' : 'Feedback'}</option>
                        <option value="general">{lang === 'ar' ? 'استفسار عام' : 'General inquiry'}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="inq-msg" className="block text-xs font-semibold mb-1.5">
                      {lang === 'ar' ? 'التفاصيل' : 'Message'}
                    </label>
                    <textarea
                      id="inq-msg"
                      rows={3}
                      value={inquiry.message}
                      onChange={(e) => setInquiry((p) => ({ ...p, message: e.target.value }))}
                      className="w-full px-3.5 py-2.5 ios-input text-sm resize-none"
                    />
                  </div>
                  {inquiryErr && (
                    <p role="alert" className="text-xs font-medium text-[var(--accent-red)]">
                      {inquiryErr}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-white rounded-full cursor-pointer ios-press"
                  >
                    {lang === 'ar' ? 'متابعة الإرسال' : 'Prepare Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Guest Reviews */}
          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 ios-card p-6">
              <p className="text-xs font-medium text-[var(--accent-brass)] mb-1.5">
                {UI.contact.reviewsLabel[lang]}
              </p>
              <div className="flex items-baseline gap-3">
                <span data-testid="rating-average" className="font-display text-5xl font-bold tabular-nums">
                  {ratingAverage.toFixed(1)}
                </span>
                <div className="text-sm text-[var(--ink-secondary)]">
                  <div className="flex items-center gap-0.5 mb-1" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= Math.round(ratingAverage)
                            ? 'fill-[var(--accent-brass)] text-[var(--accent-brass)]'
                            : 'text-[var(--ink-muted)]/35'
                        }`}
                      />
                    ))}
                  </div>
                  <span data-testid="rating-count" className="tabular-nums">
                    {ratingCount} {lang === 'ar' ? 'مراجعة' : 'reviews'}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                {RATING_DISTRIBUTION.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-3 tabular-nums font-medium">{row.stars}</span>
                    <div className="flex-1 h-2 bg-[var(--bg-surface-2)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.55, ease: LUXURY_EASE }}
                        style={{
                          width: `${row.percent}%`,
                          transformOrigin: lang === 'ar' ? 'right' : 'left',
                        }}
                        className="h-full bg-[var(--accent-brass)] rounded-full"
                      />
                    </div>
                    <span className="w-8 text-end tabular-nums text-[var(--ink-secondary)]">{row.percent}%</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-white rounded-full cursor-pointer ios-press"
              >
                <PenLine className="w-4 h-4" />
                <span>{UI.contact.writeReview[lang]}</span>
              </button>
            </div>

            <div className="lg:col-span-8 ios-card divide-y divide-[var(--rule)] overflow-hidden">
              {reviews.map((review) => (
                <article key={review.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold">{review.author}</h3>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                        {tText(review.meta, lang)} · {tText(review.dateLabel, lang)}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} / 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= review.rating
                              ? 'fill-[var(--accent-brass)] text-[var(--accent-brass)]'
                              : 'text-[var(--ink-muted)]/35'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm md:text-base leading-relaxed opacity-92">
                    {review.comment}
                  </p>
                  {review.serviceTag && (
                    <p className="mt-2.5 text-xs font-medium text-[var(--accent-brass)]">
                      {tText(review.serviceTag, lang)}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Review Sheet */}
      <AnimatePresence>
        {composerOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setComposerOpen(false)}
              className="absolute inset-0 bg-black/68 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="relative w-full md:max-w-lg bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--rule)] rounded-t-[28px] md:rounded-[24px] p-6 md:p-8 shadow-2xl safe-pb"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--rule)]">
                <h3 id="review-modal-title" className="font-display text-2xl font-bold">
                  {UI.contact.writeReview[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  aria-label="Close"
                  className="w-9 h-9 rounded-full bg-[var(--bg-surface-2)] text-[var(--ink-secondary)] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="rev-author" className="block text-xs font-semibold mb-1.5">
                    {UI.reserve.name[lang]}
                  </label>
                  <input
                    id="rev-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3.5 py-2.5 ios-input text-sm"
                  />
                </div>
                <div>
                  <span className="block text-xs font-semibold mb-2">
                    {lang === 'ar' ? 'التقييم' : 'Rating'}
                  </span>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRating(s)}
                        aria-label={`${s} / 5`}
                        className="p-1 cursor-pointer ios-press"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            s <= rating
                              ? 'fill-[var(--accent-brass)] text-[var(--accent-brass)]'
                              : 'text-[var(--ink-muted)]/35'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="rev-comment" className="block text-xs font-semibold mb-1.5">
                    {lang === 'ar' ? 'تعليقك' : 'Comment'}
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 ios-input text-sm resize-none"
                  />
                </div>
                {reviewErr && (
                  <p role="alert" className="text-xs font-medium text-[var(--accent-red)]">
                    {reviewErr}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold bg-[var(--accent-garnet)] hover:bg-[var(--accent-garnet-hover)] text-white rounded-full cursor-pointer ios-press"
                >
                  {lang === 'ar' ? 'نشر المراجعة' : 'Post Review'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
