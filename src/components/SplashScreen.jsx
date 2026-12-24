import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const INTRO_WORDS = ['Bandung', 'Creative', 'Developer'];

function createSplashAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    return new AudioCtx();
  } catch {
    return null;
  }
}

// Soft vinyl needle-drop click + warm hum when user taps the record
function playVinylDropSound(ctx) {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(190, now);
  osc.frequency.exponentialRampToValueAtTime(340, now + 0.14);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.24);
}

// Crisp marimba/wood-chime pop on each word transition
function playWordChangeSound(ctx, pitch = 523.25) {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(pitch, now);
  osc1.frequency.exponentialRampToValueAtTime(pitch * 1.12, now + 0.08);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(pitch * 2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.24);
  osc2.stop(now + 0.24);
}

// Warm chord on "Asri Hartini" reveal
function playWarmRevealChord(ctx) {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const notes = [440, 554.37, 659.25, 880]; // A major warm chord
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i % 2 === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.045);
    gain.gain.setValueAtTime(0.001, now + i * 0.045);
    gain.gain.linearRampToValueAtTime(0.14, now + i * 0.045 + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.95);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.045);
    osc.stop(now + i * 0.045 + 1.0);
  });
}

// Soft airy whoosh when curtain lifts
function playCurtainWhoosh(ctx) {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.42);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(380, now);
  filter.frequency.exponentialRampToValueAtTime(1600, now + 0.34);
  filter.Q.value = 1.0;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.09);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
}

export default function SplashScreen({ onComplete }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState('vinyl'); // 'vinyl' | 'intro' | 'reveal' | 'exit'
  const audioCtxRef = useRef(null);
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    const ctx = createSplashAudio();
    audioCtxRef.current = ctx;
    return () => {
      clearAllTimers();
      if (ctx && ctx.state !== 'closed') {
        ctx.close().catch(() => {});
      }
    };
  }, []);

  const handlePlayVinyl = async () => {
    if (phase !== 'vinyl') return;
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {}
    }

    clearAllTimers();
    playVinylDropSound(ctx);
    setWordIndex(0);
    setPhase('intro');

    const t0 = setTimeout(() => {
      playWordChangeSound(ctx, 523.25); // C5 for "Bandung"
    }, 120);

    const t1 = setTimeout(() => {
      setWordIndex(1);
      playWordChangeSound(ctx, 659.25); // E5 for "Creative"
    }, 520);

    const t2 = setTimeout(() => {
      setWordIndex(2);
      playWordChangeSound(ctx, 783.99); // G5 for "Developer"
    }, 940);

    const tReveal = setTimeout(() => {
      setPhase('reveal');
      playWarmRevealChord(ctx);
    }, 1380);

    const tExit = setTimeout(() => {
      playCurtainWhoosh(ctx);
      setPhase('exit');
    }, 2960);

    timersRef.current = [t0, t1, t2, tReveal, tExit];
  };

  const handleSkip = (e) => {
    e.stopPropagation();
    if (phase === 'exit') return;
    clearAllTimers();
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => playCurtainWhoosh(ctx))
        .catch(() => {});
    } else {
      playCurtainWhoosh(ctx);
    }
    setPhase('exit');
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== 'exit' && (
        <motion.div
          key="cream-pink-splash"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.78,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[100] h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#FBF6F0] text-[#2D1821] select-none transform-gpu will-change-transform"
        >
          {/* Soft Pastel Pink Ambient Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 20% 18%, rgba(247, 178, 201, 0.34) 0%, transparent 52%), radial-gradient(circle at 82% 80%, rgba(251, 207, 222, 0.38) 0%, transparent 54%)',
            }}
          />

          {/* Subtle Paper Grain Texture (3% opacity) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />

          {/* Center Soft Pink Blush Glow on Reveal */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={
              phase === 'reveal'
                ? { scale: 1.15, opacity: 1 }
                : { scale: 0.6, opacity: 0 }
            }
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background:
                'radial-gradient(circle, rgba(247, 178, 201, 0.45) 0%, rgba(252, 219, 231, 0.18) 48%, transparent 72%)',
            }}
            className="pointer-events-none absolute w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full will-change-transform"
          />

          {/* Center Content */}
          <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center justify-center text-center">
            <AnimatePresence mode="wait">
              {phase === 'vinyl' ? (
                <motion.div
                  key="phase-vinyl"
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.94,
                    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
                  }}
                  className="flex flex-col items-center"
                >
                  {/* Minimal Album Sleeve + Spinning Vinyl Disc */}
                  <button
                    type="button"
                    onClick={handlePlayVinyl}
                    aria-label="Putar piringan musik untuk masuk"
                    className="group relative flex items-center justify-center focus:outline-none cursor-pointer active:scale-[0.98] transition-transform duration-200"
                  >
                    {/* Square Pastel-Pink Album Sleeve (Nano Banana Artwork) */}
                    <div className="relative z-20 w-44 h-44 sm:w-56 sm:h-56 rounded-xl overflow-hidden border border-[#2D1821]/15 shadow-[0_22px_50px_rgba(45,24,33,0.18)] flex flex-col justify-between text-left">
                      <img
                        src="/assets/album-cover.jpg"
                        alt="Sampul Album Asri Hartini"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A2534]/75">
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          BDG
                        </span>
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          ID
                        </span>
                      </div>

                      <div className="relative z-10 p-4 sm:p-5 pt-0">
                        <p
                          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                          className="text-2xl sm:text-3xl leading-[0.95] text-[#2D1821] drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]"
                        >
                          Asri
                          <br />
                          <span className="italic text-[#8C2B4E]">Hartini</span>
                        </p>
                      </div>
                    </div>

                    {/* Spinning Vinyl Record Peeking Halfway Out to the Right */}
                    <div className="relative z-10 -ml-20 sm:-ml-24 flex items-center justify-center group-hover:translate-x-2 transition-transform duration-300">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                        className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full shadow-[0_14px_34px_rgba(45,24,33,0.22)]"
                      >
                        <img
                          src="/assets/vinyl-disc.png"
                          alt="Piringan Musik"
                          className="w-full h-full object-contain rounded-full"
                        />
                      </motion.div>

                      {/* Curved "KLIK" along the outer right edge of the vinyl */}
                      <svg
                        viewBox="0 0 200 200"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 w-full h-full"
                      >
                        <defs>
                          <path
                            id="klik-vinyl-arc"
                            d="M 146 54 A 65 65 0 0 1 146 146"
                          />
                        </defs>
                        <text
                          fill="#FDE2EC"
                          fontSize="12"
                          fontWeight="700"
                          letterSpacing="5"
                          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          <textPath
                            href="#klik-vinyl-arc"
                            startOffset="50%"
                            textAnchor="middle"
                          >
                            KLIK
                          </textPath>
                        </text>
                      </svg>
                    </div>
                  </button>
                </motion.div>
              ) : phase === 'intro' ? (
                <motion.div
                  key="phase-intro"
                  initial={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                  }}
                  className="relative h-14 sm:h-16 md:h-20 w-full overflow-hidden flex items-center justify-center"
                >
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={INTRO_WORDS[wordIndex]}
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-105%', opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                      className="absolute inset-x-0 text-center text-4xl sm:text-5xl md:text-6xl italic tracking-wide text-[#4A2534] will-change-transform"
                    >
                      {INTRO_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  key="phase-reveal"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center w-full"
                >
                  <div className="relative inline-flex items-center justify-center px-6 py-4 sm:px-10 sm:py-5">
                    {/* Messy Hand-Drawn Rose-Pink Scribbles around "Asri Hartini" */}
                    <svg
                      viewBox="0 0 380 110"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-3 -inset-y-2 sm:-inset-x-5 sm:-inset-y-3 w-[calc(100%+24px)] sm:w-[calc(100%+40px)] h-[calc(100%+16px)] sm:h-[calc(100%+24px)] overflow-visible"
                    >
                      <motion.path
                        d="M 16 58 C 10 18, 102 4, 204 10 C 312 16, 368 32, 360 58 C 352 84, 258 98, 152 92 C 56 86, 6 72, 24 44 C 34 28, 76 16, 132 12"
                        fill="none"
                        stroke="#E0527F"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.9 }}
                        transition={{
                          pathLength: {
                            duration: 0.48,
                            delay: 0.14,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: { duration: 0.1, delay: 0.14 },
                        }}
                      />
                      <motion.path
                        d="M 338 30 C 282 10, 128 14, 42 34 C -4 46, 12 86, 108 96 C 216 106, 342 86, 366 56 C 378 40, 326 18, 248 16"
                        fill="none"
                        stroke="#F08CAE"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.8 }}
                        transition={{
                          pathLength: {
                            duration: 0.4,
                            delay: 0.26,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: { duration: 0.1, delay: 0.26 },
                        }}
                      />
                      <motion.path
                        d="M 88 99 C 148 94, 242 104, 302 91"
                        fill="none"
                        stroke="#E0527F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.75 }}
                        transition={{
                          pathLength: {
                            duration: 0.26,
                            delay: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: { duration: 0.08, delay: 0.38 },
                        }}
                      />
                    </svg>

                    <motion.h1
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                      className="relative z-10 whitespace-nowrap text-[clamp(2.5rem,12vw,6rem)] font-normal tracking-[-0.02em] leading-none text-[#2D1821] will-change-transform"
                    >
                      Asri <span className="italic text-[#B83B66]">Hartini</span>
                    </motion.h1>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 0.75, y: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    className="mt-2 sm:mt-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#7D495D]"
                  >
                    Portfolio
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Subtle Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            className="absolute right-5 sm:right-8 bottom-5 sm:bottom-8 z-20 mb-[env(safe-area-inset-bottom)] px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-[#4A2534]/40 hover:text-[#4A2534]/85 active:text-[#4A2534] transition-colors focus:outline-none"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
