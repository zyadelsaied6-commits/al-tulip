/**
 * Warm studio-grade Web Audio sonic logo for Al Tulip.
 * Uses pure felt-piano harmonics + a damped acoustic hall impulse response.
 * Zero harsh white noise, zero sharp metallic pings, zero external audio files.
 */

let sharedCtx: AudioContext | null = null;
let cachedReverbBuffer: AudioBuffer | null = null;

function getOrCreateContext(allowCreate: boolean): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx && !allowCreate) return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  return sharedCtx;
}

export async function resumeAudioContext(): Promise<boolean> {
  const ctx = getOrCreateContext(true);
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  return ctx.state === 'running';
}

/**
 * Generates a velvety small-concert-hall impulse response (no harsh shimmer).
 */
function getWarmHallImpulse(ctx: AudioContext): AudioBuffer {
  if (cachedReverbBuffer && cachedReverbBuffer.sampleRate === ctx.sampleRate) {
    return cachedReverbBuffer;
  }
  const durationSec = 2.1;
  const length = Math.floor(ctx.sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Smooth exponential decay with gentle early fade-in
      const env = Math.min(1, i / (ctx.sampleRate * 0.015)) * Math.pow(1 - t, 2.8);
      const raw = Math.random() * 2 - 1;
      // Single-pole lowpass smooths raw noise into warm wooden-room tail
      lp = lp * 0.78 + raw * 0.22;
      data[i] = lp * env;
    }
  }

  cachedReverbBuffer = impulse;
  return impulse;
}

/**
 * Plays a single warm felt-piano / resonant singing-bowl voice.
 */
function playFeltVoice(
  ctx: AudioContext,
  destination: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  gainPeak: number,
): void {
  const voiceFilter = ctx.createBiquadFilter();
  voiceFilter.type = 'lowpass';
  voiceFilter.Q.setValueAtTime(0.65, startTime);
  voiceFilter.frequency.setValueAtTime(Math.min(1150, freq * 3.8), startTime);
  voiceFilter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.4), startTime + duration);

  const voiceGain = ctx.createGain();
  voiceGain.gain.setValueAtTime(0.0001, startTime);
  // Soft rounded felt-hammer attack (zero click)
  voiceGain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.085);
  voiceGain.gain.exponentialRampToValueAtTime(gainPeak * 0.42, startTime + 0.55);
  voiceGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  const fundamental = ctx.createOscillator();
  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, startTime);

  const secondHarmonic = ctx.createOscillator();
  const secondGain = ctx.createGain();
  secondHarmonic.type = 'sine';
  secondHarmonic.frequency.setValueAtTime(freq * 2, startTime);
  secondGain.gain.setValueAtTime(0.14, startTime);

  fundamental.connect(voiceFilter);
  secondHarmonic.connect(secondGain);
  secondGain.connect(voiceFilter);
  voiceFilter.connect(voiceGain);
  voiceGain.connect(destination);

  fundamental.start(startTime);
  secondHarmonic.start(startTime);
  fundamental.stop(startTime + duration + 0.1);
  secondHarmonic.stop(startTime + duration + 0.1);
}

/**
 * Silky Luxury Sonic Logo — warm Fmaj9 felt-piano chord blooming in a soft hall.
 * Synchronized gently to the logo pieces assembling (~2.9s tail).
 */
export function playOpeningChime(enabled = true, allowCreate = true): boolean {
  if (!enabled) return false;
  const ctx = getOrCreateContext(allowCreate);
  if (!ctx || ctx.state !== 'running') return false;

  const now = ctx.currentTime;

  const dryGain = ctx.createGain();
  dryGain.gain.setValueAtTime(0.68, now);

  const wetGain = ctx.createGain();
  wetGain.gain.setValueAtTime(0.38, now);

  const convolver = ctx.createConvolver();
  convolver.buffer = getWarmHallImpulse(ctx);

  const masterTone = ctx.createBiquadFilter();
  masterTone.type = 'lowpass';
  masterTone.frequency.setValueAtTime(1450, now);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.5, now + 0.12);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

  const chordBus = ctx.createGain();
  chordBus.gain.setValueAtTime(1, now);

  chordBus.connect(dryGain);
  chordBus.connect(convolver);
  convolver.connect(wetGain);
  dryGain.connect(masterTone);
  wetGain.connect(masterTone);
  masterTone.connect(masterGain);
  masterGain.connect(ctx.destination);

  // Warm Fmaj9 bloom — low, rich, calm, unmistakably luxury
  const voicing = [
    { freq: 87.31, delay: 0.0, dur: 2.9, amp: 0.24 },   // F2 warm base
    { freq: 130.81, delay: 0.12, dur: 2.7, amp: 0.19 }, // C3 grounded fifth
    { freq: 174.61, delay: 0.28, dur: 2.55, amp: 0.18 }, // F3 heart
    { freq: 220.0, delay: 0.52, dur: 2.35, amp: 0.15 }, // A3 warmth
    { freq: 329.63, delay: 0.82, dur: 2.15, amp: 0.13 }, // E4 luminous seventh
    { freq: 392.0, delay: 1.18, dur: 1.95, amp: 0.1 },  // G4 velvety ninth resolve
  ];

  voicing.forEach(({ freq, delay, dur, amp }) => {
    playFeltVoice(ctx, chordBus, freq, now + delay, dur, amp);
  });

  return true;
}

/**
 * Attempts to start the opening sonic logo immediately without asking for a button click.
 * Resolves true if audio actually played; false if the browser suspended autoplay.
 */
export async function tryAutoplayOpeningChime(enabled = true): Promise<boolean> {
  if (!enabled) return false;
  const ctx = getOrCreateContext(true);
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  if (ctx.state !== 'running') return false;
  return playOpeningChime(true, true);
}

/** Subtle muted wooden touch tick for keypad & quiet controls. */
export function playSoftTap(enabled = true): void {
  if (!enabled) return;
  const ctx = getOrCreateContext(true);
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.045);

  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** Gentle warm 2-note felt confirmation chime (F4 → C5). */
export function playSuccessChime(enabled = true): void {
  if (!enabled) return;
  const ctx = getOrCreateContext(true);
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.32, now);
  master.connect(ctx.destination);

  playFeltVoice(ctx, master, 349.23, now, 0.9, 0.25);       // F4
  playFeltVoice(ctx, master, 523.25, now + 0.14, 1.05, 0.22); // C5
}
