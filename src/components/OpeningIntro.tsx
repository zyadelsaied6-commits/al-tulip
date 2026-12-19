import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { BRAND_ASSETS } from '../data/restaurantData';
import type { Language } from '../types/restaurant';
import {
  playOpeningChime,
  resumeAudioContext,
  tryAutoplayOpeningChime,
} from '../utils/soundFx';
import { LUXURY_EASE } from './PageTransition';

interface OpeningIntroProps {
  visible: boolean;
  lang: Language;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onComplete: () => void;
}

const INTRO_DURATION_MS = 3900;

/**
 * Exact non-overlapping clip slices of /assets/images/al-tulip-logo.png (613×539).
 * Each authentic piece of the official logo builds sequentially into position.
 */
const LOGO_PIECES = [
  {
    id: 'tulip-left',
    clip: 'inset(0% 50% 37% 18%)',
    initial: { opacity: 0, x: -12, y: 18, scale: 0.94 },
    delay: 0.08,
    duration: 0.9,
  },
  {
    id: 'tulip-right',
    clip: 'inset(0% 18% 37% 50%)',
    initial: { opacity: 0, x: 12, y: 18, scale: 0.94 },
    delay: 0.2,
    duration: 0.9,
  },
  {
    id: 'al-prefix',
    clip: 'inset(52% 81% 36% 0%)',
    initial: { opacity: 0, x: -14, y: 0, scale: 0.98 },
    delay: 0.78,
    duration: 0.58,
  },
  {
    id: 'letter-t',
    clip: 'inset(63.5% 80% 9% 0%)',
    initial: { opacity: 0, x: 0, y: 18, scale: 0.98 },
    delay: 0.88,
    duration: 0.62,
  },
  {
    id: 'letter-u',
    clip: 'inset(63.5% 56% 9% 20%)',
    initial: { opacity: 0, x: 0, y: 18, scale: 0.98 },
    delay: 0.98,
    duration: 0.62,
  },
  {
    id: 'letter-l',
    clip: 'inset(63.5% 35.5% 9% 44%)',
    initial: { opacity: 0, x: 0, y: 18, scale: 0.98 },
    delay: 1.08,
    duration: 0.62,
  },
  {
    id: 'keffiyeh-i',
    clip: 'inset(58.5% 19% 6% 64.5%)',
    initial: { opacity: 0, x: 0, y: 24, scale: 0.96 },
    delay: 1.18,
    duration: 0.72,
  },
  {
    id: 'letter-p',
    clip: 'inset(63.5% 0% 9% 81%)',
    initial: { opacity: 0, x: 0, y: 18, scale: 0.98 },
    delay: 1.3,
    duration: 0.62,
  },
  {
    id: 'cafe-subtitle',
    clip: 'inset(91% 0% 0% 0%)',
    initial: { opacity: 0, x: 0, y: 10, scale: 0.99 },
    delay: 1.54,
    duration: 0.68,
  },
] as const;

export function OpeningIntro({
  visible,
  lang,
  soundEnabled,
  onToggleSound,
  onComplete,
}: OpeningIntroProps) {
  const hasPlayedRef = useRef(false);

  // Immediately attempt warm hall sonic logo playback with zero buttons;
  // if browser suspends autoplay before first interaction, unlock silently on first touch.
  useEffect(() => {
    if (!visible) {
      hasPlayedRef.current = false;
      return;
    }

    let cancelled = false;

    const triggerChime = async (fromGesture: boolean) => {
      if (cancelled || hasPlayedRef.current || !soundEnabled) return;
      if (fromGesture) {
        const unlocked = await resumeAudioContext();
        if (unlocked && !cancelled && !hasPlayedRef.current) {
          hasPlayedRef.current = playOpeningChime(true, true);
        }
      } else {
        const played = await tryAutoplayOpeningChime(true);
        if (played && !cancelled) {
          hasPlayedRef.current = true;
        }
      }
    };

    void triggerChime(false);

    const onFirstGesture = () => {
      void triggerChime(true);
    };

    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('touchstart', onFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { once: true, passive: true });

    const finishTimer = window.setTimeout(() => {
      if (!cancelled) {
        onComplete();
      }
    }, INTRO_DURATION_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(finishTimer);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [visible, soundEnabled, onComplete]);

  const handleMuteToggle = async (event: React.MouseEvent) => {
    event.stopPropagation();
    const nextEnabled = !soundEnabled;
    onToggleSound();
    if (nextEnabled && !hasPlayedRef.current) {
      const unlocked = await resumeAudioContext();
      if (unlocked) {
        hasPlayedRef.current = playOpeningChime(true, true);
      }
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.18, ease: LUXURY_EASE } }}
          role="dialog"
          aria-modal="true"
          aria-label="Al Tulip"
          className="fixed inset-0 z-[100] bg-[#060706] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Quiet warm ambient glow behind the logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 0.2, scale: 1.1 }}
            transition={{ duration: 2.0, ease: LUXURY_EASE }}
            className="pointer-events-none absolute w-[360px] h-[360px] md:w-[500px] md:h-[500px] rounded-full bg-[#D1AE62] blur-[155px]"
            aria-hidden="true"
          />

          {/* Ultra-discreet corner controls */}
          <div className="absolute top-6 inset-x-7 flex items-center justify-between safe-pt z-20">
            <button
              type="button"
              onClick={handleMuteToggle}
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              className="p-2 text-[#D1AE62]/65 hover:text-[#D1AE62] transition-colors cursor-pointer ios-press"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#A4ABA7]/55" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onComplete}
              className="py-1.5 text-xs tracking-wide text-[#F5F3EE]/40 hover:text-[#F5F3EE]/85 transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'تخطي' : lang === 'fr' ? 'Passer' : lang === 'ru' ? 'Пропустить' : 'Skip'}
            </button>
          </div>

          {/* Pure Logo Construction Stage — ZERO external words, ZERO rings, ZERO buttons */}
          <motion.div
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.24, ease: LUXURY_EASE } }}
            className="relative z-10 w-[230px] md:w-[300px] aspect-[613/539]"
          >
            {LOGO_PIECES.map((piece) => (
              <motion.img
                key={piece.id}
                src={BRAND_ASSETS.fullLogo}
                alt=""
                aria-hidden="true"
                draggable={false}
                initial={piece.initial}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: LUXURY_EASE,
                }}
                style={{ clipPath: piece.clip }}
                className="pointer-events-none absolute inset-0 w-full h-full object-contain will-change-transform"
              />
            ))}

            {/* Seamless accessible logo anchor fading in as pieces lock */}
            <motion.img
              src={BRAND_ASSETS.fullLogo}
              alt="Al Tulip Café & Restaurant"
              draggable={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 2.05, ease: 'easeOut' }}
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_54px_rgba(209,174,98,0.22)]"
            />

            {/* Single restrained diagonal metallic light sheen strictly clipped to the logo */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 1.95 }}
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
              style={{
                WebkitMaskImage: `url(${BRAND_ASSETS.fullLogo})`,
                maskImage: `url(${BRAND_ASSETS.fullLogo})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            >
              <motion.span
                initial={{ x: '-160%', opacity: 0 }}
                animate={{ x: '220%', opacity: [0, 0.95, 0] }}
                transition={{
                  duration: 1.05,
                  delay: 2.0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block absolute inset-y-0 w-24 -skew-x-[24deg] bg-gradient-to-r from-transparent via-[#fff8dc]/90 to-transparent"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
