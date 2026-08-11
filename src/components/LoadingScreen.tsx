import React, { useEffect, useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onLoaded: () => void;
}

export function LoadingScreen({ onLoaded }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const gradientId = useId();

  const loadingMessages = [
    'घाट सज रहा है…',
    'प्रसाद तैयार है…',
    'सूरज उगने वाला है…',
    'घाट पर चलऽ…',
  ];

  useEffect(() => {
    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
    }

    // Smooth progress counter over ~3 seconds
    const startTime = Date.now();
    const duration = 3000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress < 30) {
        setStepIndex(0);
      } else if (currentProgress < 60) {
        setStepIndex(1);
      } else if (currentProgress < 88) {
        setStepIndex(2);
      } else {
        setStepIndex(3);
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onLoaded();
        }, 250);
      }
    }, 40);

    return () => {
      clearInterval(interval);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, [onLoaded]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col justify-between items-center bg-[#09070a] text-[#fef3c7] overflow-hidden select-none"
    >
      {/* BACKGROUND SCENERY LAYER (RESPONSIVE RIVERSIDE SCENE WITH SUN & DIYAS) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Base Atmospheric Sky & Sunset Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09050d] via-[#1d0914] via-40% to-[#501207]" />

        {/* Vector Landscape Scene */}
        <svg
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1440 900"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            {/* Sun Glow Radial */}
            <radialGradient id={`${gradientId}-lsSunGlow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="20%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.75" />
              <stop offset="75%" stopColor="#ea580c" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#09070a" stopOpacity="0" />
            </radialGradient>

            {/* River Shimmer */}
            <linearGradient id={`${gradientId}-lsRiverShimmer`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
              <stop offset="30%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#ea580c" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#09070a" stopOpacity="0" />
            </linearGradient>

            {/* Diya Flame Glow */}
            <radialGradient id={`${gradientId}-lsFlame`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="30%" stopColor="#fef08a" stopOpacity="1" />
              <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
            </radialGradient>

            {/* Saree & Devotee Gradients */}
            <linearGradient id={`${gradientId}-lsSaree`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="60%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#781d0b" />
            </linearGradient>

            {/* Water Base Gradient */}
            <linearGradient id={`${gradientId}-lsWater`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1a0914" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#0e050c" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#09070a" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* SOFT SOLAR SUN (RISING/SETTING) */}
          <g className={prefersReducedMotion ? '' : 'animate-pulse'}>
            <circle cx="720" cy="330" r="190" fill={`url(#${gradientId}-lsSunGlow)`} />
            <circle cx="720" cy="330" r="32" fill="#ffffff" />
          </g>

          {/* DISTANT TEMPLE DOME SILHOUETTES */}
          <g fill="#14070a" opacity="0.65">
            {/* Left Bank Temple */}
            <polygon points="180,420 205,340 230,420" />
            <polygon points="192,350 205,300 218,350" />
            <rect x="203" y="288" width="4" height="15" fill="#ea580c" />
            <polygon points="207,288 225,294 207,300" fill="#ea580c" />

            {/* Right Bank Temple */}
            <polygon points="1210,420 1235,340 1260,420" />
            <polygon points="1222,350 1235,300 1248,350" />
            <rect x="1233" y="288" width="4" height="15" fill="#ea580c" />
            <polygon points="1237,288 1255,294 1237,300" fill="#ea580c" />
          </g>

          {/* RIVER GANGES WATER */}
          <rect x="0" y="410" width="1440" height="490" fill={`url(#${gradientId}-lsWater)`} />

          {/* SUNLIGHT REFLECTION SHIMMER TRAIL */}
          <polygon points="640,410 800,410 1020,900 420,900" fill={`url(#${gradientId}-lsRiverShimmer)`} opacity="0.75" />

          {/* RIPPLE LIGHT HIGHLIGHTS ON WATER */}
          <g stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" opacity="0.4">
            <line x1="580" y1="440" x2="680" y2="440" />
            <line x1="720" y1="455" x2="860" y2="455" />
            <line x1="520" y1="490" x2="720" y2="490" strokeWidth="2" opacity="0.55" />
            <line x1="600" y1="530" x2="880" y2="530" strokeWidth="2.5" opacity="0.65" />
            <line x1="500" y1="590" x2="820" y2="590" strokeWidth="3" opacity="0.7" />
          </g>

          {/* DEVOTEES IN WATER OFFERING SURYA ARGHYA */}
          <g opacity="0.9">
            {/* Center Devotee Woman in Orange Saree */}
            <path
              d="M 680,560 C 680,450 692,430 705,405 C 712,392 725,392 732,405 C 745,430 758,450 758,560 Z"
              fill={`url(#${gradientId}-lsSaree)`}
            />
            {/* Head & Vermillion Sindoor */}
            <circle cx="718" cy="395" r="14" fill="#3b1104" />
            <path d="M 716,378 L 720,378 L 718,392 Z" fill="#dc2626" />
            {/* Raised Arms with Bamboo Soop */}
            <path d="M 700,430 Q 680,398 670,380 L 720,368 Q 730,398 735,430 Z" fill="#78350f" />
            {/* Soop Daliya Basket */}
            <polygon points="650,380 710,362 730,382 670,400" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
            {/* Lit Diya in Soop */}
            <circle cx="690" cy="376" r="8" fill={`url(#${gradientId}-lsFlame)`} />
          </g>

          {/* FLOATING DIYAS WITH FLAME GLOW */}
          <g className={prefersReducedMotion ? '' : 'animate-pulse'}>
            {/* Left Floating Diya */}
            <ellipse cx="480" cy="520" rx="18" ry="6" fill="#7c2d12" />
            <circle cx="480" cy="514" r="14" fill={`url(#${gradientId}-lsFlame)`} />

            {/* Right Floating Diya */}
            <ellipse cx="940" cy="540" rx="20" ry="7" fill="#7c2d12" />
            <circle cx="940" cy="533" r="16" fill={`url(#${gradientId}-lsFlame)`} />

            {/* Center Near Diya */}
            <ellipse cx="710" cy="620" rx="28" ry="9" fill="#7c2d12" />
            <circle cx="710" cy="611" r="22" fill={`url(#${gradientId}-lsFlame)`} />
          </g>
        </svg>

        {/* CONTRAST OVERLAYS FOR 100% READABILITY */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,7,10,0.65)_0%,rgba(9,7,10,0.92)_100%)] z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09070a]/90 via-[#09070a]/40 to-[#09070a] z-10" />
      </div>

      {/* TOP HEADER SECTION (SAFE AREA) */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 pt-8 px-6 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#21110a]/80 border border-[#f59e0b]/30 shadow-[0_0_15px_rgba(245,158,11,0.2)] backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#f59e0b] animate-spin-slow" />
          <span className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.22em] text-[#f59e0b] uppercase">
            Chhath Puja • Bihar / Purvanchal
          </span>
        </div>
      </motion.div>

      {/* CENTER HERO BRANDING CONTENT */}
      <div className="relative z-20 flex flex-col items-center justify-center px-6 text-center max-w-xl my-auto">
        {/* Glow Emblem Diya Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.08, 1], opacity: 1 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-5 sm:mb-6 p-3.5 sm:p-4 rounded-full bg-gradient-to-t from-[#ea580c]/30 to-[#f59e0b]/10 border border-[#f59e0b]/40 shadow-[0_0_35px_rgba(245,158,11,0.45)] backdrop-blur-sm"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center relative">
            <div className="w-4 h-7 bg-gradient-to-t from-red-600 via-amber-400 to-yellow-100 rounded-full animate-flame shadow-[0_0_20px_rgba(245,158,11,1)]" />
            <div className="absolute bottom-0 w-8 h-2.5 bg-[#78350f] rounded-b-full border-t border-amber-400/80" />
          </div>
        </motion.div>

        {/* Large Readable "छठ" Branding */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-yatra text-6xl sm:text-7xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-[#fffbeb] via-[#f59e0b] to-[#ea580c] tracking-widest mb-3 drop-shadow-[0_4px_25px_rgba(234,88,12,0.6)]"
        >
          छठ
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-devanagari text-base sm:text-lg md:text-xl text-[#fef3c7]/90 tracking-wide font-medium mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          एक शाम, एक घाट, एक याद।
        </motion.p>

        {/* Animated Loading Message */}
        <div className="h-8 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={stepIndex}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="font-devanagari text-sm sm:text-base font-semibold text-[#f59e0b] tracking-wider"
            >
              {loadingMessages[stepIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* BOTTOM SAFE AREA - SLIM PROGRESS BAR */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-20 pb-8 sm:pb-12 px-6 w-full max-w-sm sm:max-w-md flex flex-col items-center safe-pb"
      >
        {/* Progress Track */}
        <div className="w-full h-1.5 bg-[#261710]/90 rounded-full overflow-hidden border border-[#78350f]/50 shadow-inner relative">
          <motion.div
            className="h-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#fef08a] rounded-full shadow-[0_0_12px_rgba(245,158,11,0.8)] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Subtle Percentage Counter */}
        <div className="mt-2.5 flex items-center justify-between w-full text-[10px] sm:text-xs font-mono text-[#fef3c7]/50 tracking-widest">
          <span>जय छठी मईया</span>
          <span>{progress}%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default LoadingScreen;
