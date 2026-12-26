import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, FastForward } from 'lucide-react';

interface WelcomeIntroProps {
  onEnter: () => void;
}

const INTRO_DURATION_MS = 6500; // 6.5 seconds (within 6–7s window)

export const WelcomeIntro: React.FC<WelcomeIntroProps> = ({ onEnter }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(Math.ceil(INTRO_DURATION_MS / 1000));
  const exitedRef = useRef(false);

  const safeEnter = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    onEnter();
  };

  useEffect(() => {
    const start = Date.now();
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((INTRO_DURATION_MS - (Date.now() - start)) / 1000));
      setSecondsLeft(remaining);
    }, 200);

    const timer = window.setTimeout(() => {
      safeEnter();
    }, INTRO_DURATION_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') safeEnter();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-navy text-white px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to K.M Borewells and K.M Enterprises"
    >
      {/* Multi-colour cinematic industrial background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.30) 0%, transparent 45%), radial-gradient(circle at 80% 25%, rgba(124, 58, 237, 0.28) 0%, transparent 45%), radial-gradient(circle at 50% 85%, rgba(37, 99, 235, 0.34) 0%, transparent 50%), linear-gradient(160deg, #071b33 0%, #0b2548 52%, #071b33 100%)',
        }}
      />

      {/* Subtle animated water ripples */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border border-cyanbrand/20 animate-ripple" />
        <div
          className="absolute h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-electric/25 animate-ripple"
          style={{ animationDelay: '1.1s' }}
        />
        <div
          className="absolute h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full border border-turquoise/15 animate-ripple"
          style={{ animationDelay: '2.1s' }}
        />
      </div>

      {/* Animated water waves at the bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 sm:h-36 overflow-hidden opacity-45">
        <svg
          className="absolute bottom-0 left-0 h-full w-[200%] animate-waveMove"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path
            fill="url(#kmWaveGrad)"
            d="M0,96L60,85.3C120,75,240,53,360,58.7C480,64,600,96,720,96C840,96,960,64,1080,53.3C1200,43,1320,53,1380,58.7L1440,64L1440,160L0,160Z"
          />
          <defs>
            <linearGradient id="kmWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Skip Intro Button (always accessible) */}
      <button
        type="button"
        onClick={safeEnter}
        className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md transition hover:bg-white/20 hover:text-white"
      >
        <FastForward className="h-3.5 w-3.5" />
        Skip Intro
      </button>

      {/* Main Centered Showcase */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        {/* Official Logo Reveal — preserves original uploaded logo */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-7"
        >
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-cyanbrand/40 via-electric/30 to-purplebrand/40 blur-xl opacity-80" />
          <div className="relative overflow-hidden rounded-3xl bg-white p-3 sm:p-4 shadow-2xl ring-2 ring-cyanbrand/40">
            <img
              src="/assets/logo/kmbs-logo.jpg"
              alt="K.M Borewells Official Logo — KMBS We Serve Water"
              className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 object-contain"
            />
          </div>
        </motion.div>

        {/* Welcome Text Sequence */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyanbrand/35 bg-cyanbrand/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200"
        >
          <Droplets className="h-3.5 w-3.5 text-cyanbrand" />
          Welcome To
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow"
        >
          K.M BOREWELLS
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.55 }}
          className="my-3 h-1 w-40 rounded-full bg-gradient-to-r from-cyanbrand via-electric to-orangebrand"
        />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.65 }}
          className="font-display text-2xl sm:text-4xl md:text-[2.6rem] font-bold tracking-tight bg-gradient-to-r from-cyan-200 via-white to-amber-200 bg-clip-text text-transparent"
        >
          K.M ENTERPRISES
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.65, duration: 0.6 }}
          className="mt-4 max-w-2xl text-sm sm:text-base text-slate-200/90"
        >
          Hydraulic Borewell Drilling, High-Pressure Flushing &amp; Authorised C.R.I. Pumps Dealer — Sriperumbudur
        </motion.p>

        {/* Enter Website Button + Auto-Redirect Progress */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.55 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={safeEnter}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyanbrand via-electric to-royal px-8 py-3.5 text-sm sm:text-base font-bold uppercase tracking-wider text-white shadow-glow transition duration-300 hover:scale-[1.03] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyanbrand/40"
          >
            Enter Website
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>

          <div className="flex flex-col items-center gap-1.5 text-xs text-cyan-100/85">
            <span className="h-1.5 w-48 overflow-hidden rounded-full bg-white/15">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: INTRO_DURATION_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="block h-full w-full bg-gradient-to-r from-cyanbrand via-electric to-orangebrand"
              />
            </span>
            <span className="tabular-nums">
              {secondsLeft > 0
                ? `Opening homepage automatically in ${secondsLeft}s...`
                : 'Opening homepage...'}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
