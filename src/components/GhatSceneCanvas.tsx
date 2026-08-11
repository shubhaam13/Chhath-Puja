import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FloatingDiya, TimePhaseConfig } from '../types';
import { audioEngine } from '../services/audioSynth';
import { Sparkles, Bell, Eye } from 'lucide-react';

interface GhatSceneCanvasProps {
  timeConfig: TimePhaseConfig;
  floatingDiyas: FloatingDiya[];
  onLightDiyaRequested: () => void;
  onEggTriggered: () => void;
  isArghyaActive: boolean;
}

export function GhatSceneCanvas({
  timeConfig,
  floatingDiyas,
  onLightDiyaRequested,
  onEggTriggered,
  isArghyaActive,
}: GhatSceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sunClickCount, setSunClickCount] = useState<number>(0);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // Show Toast notice
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Parallax mouse movement handler
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  // Trigger audio on Arghya activation
  useEffect(() => {
    if (isArghyaActive) {
      audioEngine.playTempleBell();
      setTimeout(() => audioEngine.playWaterRipple(), 500);
    }
  }, [isArghyaActive]);

  // Handle River Click for ripple and water sound
  const handleRiverClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    audioEngine.playWaterRipple();

    setRipples((prev) => [...prev, { id: Date.now(), x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== Date.now()));
    }, 1200);

    showToast("गंगाजल में लहर… जय छठी मईया।");
  };

  // Handle Bell Click
  const handleBellClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playTempleBell();
    showToast("🔔 मन्दिर के घण्टा बजावब... शुभ होइ।");
  };

  // Handle Diya Click
  const handleDiyaClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playDiyaSpark();
    showToast("✨ दीया जगमगा उठल बा!");
  };

  // Handle Sun / Moon Easter Egg Click
  const handleSunClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextCount = sunClickCount + 1;
    setSunClickCount(nextCount);
    if (nextCount >= 3) {
      onEggTriggered();
      setSunClickCount(0);
    } else {
      showToast(`सूर्य देव के प्रणाम 🙏 (${3 - nextCount} बार अउर दबाईं)`);
    }
  };

  return (
    <div
      id="ghat-canvas-section"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full h-[85vh] min-h-[580px] max-h-[850px] overflow-hidden select-none transition-all duration-1000 ${
        isArghyaActive ? 'brightness-110 saturate-125 shadow-[0_0_80px_rgba(255,78,0,0.5)]' : ''
      }`}
    >
      {/* ARGHYA RITUAL CEREMONY OVERLAY */}
      <AnimatePresence>
        {isArghyaActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 pointer-events-none flex flex-col items-center justify-between p-6 bg-gradient-to-b from-[#ff4e00]/20 via-amber-500/10 to-[#ff4e00]/20"
          >
            {/* Top Arghya Banner */}
            <motion.div
              initial={{ y: -30, scale: 0.9 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -30, scale: 0.9 }}
              className="px-6 py-3 rounded-full bg-black/80 backdrop-blur-md border-2 border-[#ff4e00] text-center shadow-[0_0_30px_rgba(255,78,0,0.8)]"
            >
              <div className="flex items-center gap-2 justify-center text-[#ffd700] text-xs font-mono font-bold uppercase tracking-[0.2em]">
                <Sparkles className="w-4 h-4 text-[#ff4e00] animate-spin" />
                <span>पवित्र अर्घ्य समर्पण समारोह</span>
              </div>
              <p className="font-yatra text-xl md:text-2xl text-white mt-1">
                🌅 "ओम सूर्याय नमः! संध्या अर्घ्य स्वीकार हो।"
              </p>
            </motion.div>

            {/* Pouring Milk/Water Arghya Kalash Center Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.95, 1.05, 0.95], opacity: 1 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex flex-col items-center my-auto"
            >
              {/* Golden Sun Aura */}
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-[#ff4e00] via-[#ffd700] to-amber-200 blur-2xl opacity-40 animate-pulse" />
              
              {/* Kalash Icon / Stream */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ffd700] to-[#ea580c] border-2 border-white flex items-center justify-center shadow-[0_0_30px_rgba(255,215,0,0.9)] animate-bounce">
                  <span className="font-yatra text-2xl text-white">अर्घ्य</span>
                </div>
                {/* Flowing Water Stream to River */}
                <div className="w-3 h-32 bg-gradient-to-b from-amber-100 via-white/80 to-transparent rounded-full blur-[1px] animate-[pulse_1s_infinite] shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-40 glass-panel-warm px-5 py-2.5 rounded-full border border-[#f59e0b]/40 shadow-xl text-center"
          >
            <p className="font-devanagari text-sm font-semibold text-[#fef3c7] tracking-wide">
              {toastMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 1: SKY BACKGROUND */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${timeConfig.skyGradient} transition-colors duration-1000`}
        style={{
          transform: `translate3d(${mousePos.x * -10}px, ${mousePos.y * -10}px, 0)`,
        }}
      >
        {/* Stars (Visible in twilight/night) */}
        {timeConfig.starOpacity > 0 && (
          <div
            className="absolute inset-0 transition-opacity duration-1000 pointer-events-none"
            style={{ opacity: timeConfig.starOpacity }}
          >
            <div className="absolute top-10 left-[15%] w-1.5 h-1.5 bg-white rounded-full animate-ping [animation-duration:3s]" />
            <div className="absolute top-20 left-[45%] w-1 h-1 bg-amber-100 rounded-full animate-pulse" />
            <div className="absolute top-12 left-[75%] w-2 h-2 bg-yellow-200 rounded-full animate-ping [animation-duration:4s]" />
            <div className="absolute top-28 left-[88%] w-1 h-1 bg-white rounded-full animate-pulse" />
            <div className="absolute top-6 left-[60%] w-1.5 h-1.5 bg-amber-200 rounded-full animate-ping" />
          </div>
        )}

        {/* SUN or MOON */}
        {timeConfig.isSunVisible && (
          <button
            onClick={handleSunClick}
            style={{ top: `${timeConfig.sunY}%` }}
            className="absolute left-1/2 -translate-x-1/2 transition-all duration-1000 group cursor-pointer focus:outline-none"
          >
            <div
              className="w-24 h-24 md:w-32 md:h-32 rounded-full transition-all duration-1000"
              style={{
                backgroundColor: timeConfig.sunColor,
                boxShadow: `0 0 80px ${timeConfig.sunColor}, 0 0 160px ${timeConfig.sunColor}`,
              }}
            />
            {/* Sun Rays Halo */}
            <div className="absolute -inset-8 rounded-full border border-amber-300/30 animate-spin [animation-duration:30s]" />
          </button>
        )}

        {timeConfig.isMoonVisible && (
          <button
            onClick={handleSunClick}
            className="absolute top-[18%] right-[20%] transition-all duration-1000 cursor-pointer group focus:outline-none"
          >
            <div className="w-16 h-16 rounded-full bg-amber-100/90 shadow-[0_0_50px_rgba(254,243,199,0.8)] relative overflow-hidden">
              <div className="absolute inset-0 bg-[#0a0f24] rounded-full translate-x-3 -translate-y-1 opacity-70" />
            </div>
          </button>
        )}

        {/* Distant Birds Flying Silhouette */}
        <div className="absolute top-16 left-10 opacity-40 pointer-events-none">
          <svg className="w-24 h-12 text-[#2a1308] fill-current" viewBox="0 0 100 50">
            <path d="M 0,20 Q 15,10 30,20 Q 45,10 60,20 Q 75,10 90,20 Q 105,10 120,20" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>

      {/* Layer 2: DISTANT RIVER BANK & TEMPLE SILHOUETTES */}
      <div
        className="absolute bottom-[38%] left-0 right-0 h-40 pointer-events-none transition-transform duration-500"
        style={{
          transform: `translate3d(${mousePos.x * -20}px, ${mousePos.y * -15}px, 0)`,
        }}
      >
        {/* Temple Spire Silhouettes */}
        <svg
          className="w-full h-full text-[#1d0b06] fill-current opacity-85 transition-colors duration-1000"
          preserveAspectRatio="none"
          viewBox="0 0 1200 200"
        >
          {/* Distant trees & temples */}
          <path d="M 0,200 L 0,160 Q 80,150 150,170 T 300,165 L 340,110 L 350,165 Q 450,150 550,168 L 570,80 L 580,70 L 590,80 L 610,168 Q 750,150 880,172 L 910,105 L 920,172 Q 1050,155 1200,160 L 1200,200 Z" />
        </svg>

        {/* Temple Bell interactive button */}
        <button
          onClick={handleBellClick}
          className="absolute left-[48%] bottom-[50%] pointer-events-auto group p-2 rounded-full hover:bg-amber-500/20 transition-all cursor-pointer"
          title="मन्दिर का घण्टा बजाएँ"
        >
          <Bell className="w-6 h-6 text-[#f59e0b] animate-bounce group-hover:text-amber-300 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
        </button>

        {/* Incense Smoke Effects */}
        <div className="absolute left-[30%] bottom-[45%] w-2 h-16 bg-gradient-to-t from-stone-400/30 to-transparent rounded-full animate-incense" />
        <div className="absolute left-[65%] bottom-[40%] w-2 h-20 bg-gradient-to-t from-amber-200/30 to-transparent rounded-full animate-incense [animation-delay:1.5s]" />
      </div>

      {/* Layer 3: RIVER & WATER REFLECTIONS */}
      <div
        onClick={handleRiverClick}
        className={`absolute bottom-0 left-0 right-0 h-[42%] bg-gradient-to-b ${timeConfig.riverGradient} transition-colors duration-1000 cursor-pointer overflow-hidden border-t border-[#f59e0b]/20`}
        style={{
          transform: `translate3d(${mousePos.x * -30}px, ${mousePos.y * -20}px, 0)`,
        }}
      >
        {/* Water Surface Shimmer */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.25)_0%,transparent_75%)] animate-pulse-glow" />

        {/* Ripple Click Animations */}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-[#fef3c7]/60 animate-ping pointer-events-none"
            style={{ left: r.x, top: r.y }}
          />
        ))}

        {/* User Floating Diyas on River */}
        {floatingDiyas.map((diya) => (
          <motion.div
            key={diya.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 25, 50, 75],
              y: [0, -3, 3, 0],
            }}
            transition={{
              x: { duration: 25 / diya.speed, repeat: Infinity, ease: 'linear' },
              y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 1 },
            }}
            style={{
              left: `${diya.xPercentage}%`,
              bottom: `${20 + (parseInt(diya.id) % 40)}%`,
            }}
            className="absolute z-20 flex flex-col items-center group cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              showToast(`दीया: "${diya.wish}" — ${diya.name}`);
            }}
          >
            {/* Diya Flame */}
            <div className="w-4 h-6 bg-gradient-to-t from-orange-600 via-amber-400 to-yellow-200 rounded-full animate-flame shadow-[0_0_15px_rgba(251,146,60,0.9)]" />
            {/* Clay Base */}
            <div className="w-7 h-2 bg-[#78350f] rounded-b-full border-t border-amber-500/50" />
            {/* Water Reflection */}
            <div className="w-10 h-3 bg-amber-500/30 rounded-full blur-xs mt-0.5" />

            {/* Hover Wish Tooltip */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 glass-panel px-3 py-1 rounded-lg text-[11px] font-devanagari text-[#fef3c7] whitespace-nowrap pointer-events-none shadow-lg">
              🙏 {diya.wish} ({diya.name})
            </div>
          </motion.div>
        ))}

        {/* Default Decorative Water Diyas */}
        <div className="absolute left-[20%] bottom-[35%] z-10 flex flex-col items-center animate-float-gentle">
          <div className="w-3 h-5 bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 rounded-full animate-flame shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="w-6 h-2 bg-[#542308] rounded-b-full" />
          <div className="w-8 h-2 bg-amber-500/20 rounded-full blur-xs" />
        </div>

        <div className="absolute left-[70%] bottom-[25%] z-10 flex flex-col items-center animate-float-gentle [animation-delay:1.5s]">
          <div className="w-3 h-5 bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 rounded-full animate-flame shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="w-6 h-2 bg-[#542308] rounded-b-full" />
          <div className="w-8 h-2 bg-amber-500/20 rounded-full blur-xs" />
        </div>
      </div>

      {/* Layer 4: GHAT STEPS & SILHOUETTES */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[28%] pointer-events-none"
        style={{
          transform: `translate3d(${mousePos.x * -40}px, ${mousePos.y * -25}px, 0)`,
        }}
      >
        {/* Ghat Stone Steps */}
        <div className="w-full h-full bg-gradient-to-t from-[#0d0705] via-[#21110b] to-transparent border-t-2 border-[#78350f]/50 relative">
          {/* Step lines */}
          <div className="absolute top-[25%] left-0 right-0 h-0.5 bg-[#422012]/40" />
          <div className="absolute top-[50%] left-0 right-0 h-0.5 bg-[#422012]/60" />
          <div className="absolute top-[75%] left-0 right-0 h-0.5 bg-[#422012]/80" />

          {/* Interactive Step Diyas */}
          <div className="absolute left-[10%] top-[20%] pointer-events-auto flex gap-6">
            {[1, 2, 3].map((id) => (
              <button
                key={id}
                onClick={handleDiyaClick}
                className="group cursor-pointer p-1 focus:outline-none"
                title="दीया प्रज्वलित करें"
              >
                <div className="w-3.5 h-5 bg-gradient-to-t from-red-600 via-amber-400 to-yellow-100 rounded-full animate-flame shadow-[0_0_15px_rgba(245,158,11,0.9)] group-hover:scale-125 transition-transform" />
                <div className="w-5 h-1.5 bg-[#542308] rounded-b-full" />
              </button>
            ))}
          </div>

          <div className="absolute right-[12%] top-[30%] pointer-events-auto flex gap-6">
            {[4, 5, 6].map((id) => (
              <button
                key={id}
                onClick={handleDiyaClick}
                className="group cursor-pointer p-1 focus:outline-none"
                title="दीया प्रज्वलित करें"
              >
                <div className="w-3.5 h-5 bg-gradient-to-t from-red-600 via-amber-400 to-yellow-100 rounded-full animate-flame shadow-[0_0_15px_rgba(245,158,11,0.9)] group-hover:scale-125 transition-transform" />
                <div className="w-5 h-1.5 bg-[#542308] rounded-b-full" />
              </button>
            ))}
          </div>

          {/* Crowd / Women Standing Silhouettes */}
          <div className="absolute bottom-[20%] left-[15%] w-16 h-28 opacity-80">
            <svg viewBox="0 0 60 100" className="w-full h-full fill-[#130704]">
              {/* Woman in saree holding soop */}
              <path d="M 30,10 C 25,10 25,20 30,20 C 35,20 35,10 30,10 Z M 20,25 C 10,40 5,80 15,95 C 25,95 40,95 45,95 C 55,80 50,40 40,25 Z M 15,35 Q 30,30 45,35 L 50,45 Q 30,40 10,45 Z" />
            </svg>
          </div>

          <div className="absolute bottom-[22%] right-[18%] w-16 h-28 opacity-80">
            <svg viewBox="0 0 60 100" className="w-full h-full fill-[#130704]">
              {/* Family silhouette */}
              <path d="M 25,12 C 20,12 20,22 25,22 C 30,22 30,12 25,12 Z M 15,28 C 8,42 8,85 18,95 C 28,95 38,95 42,95 C 48,85 45,42 35,28 Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating Action Button: Light a Diya */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onLightDiyaRequested}
        className="absolute bottom-6 right-6 z-30 font-devanagari font-bold text-sm px-4 py-2.5 rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#ea580c] text-stone-950 shadow-[0_0_20px_rgba(245,158,11,0.6)] border border-amber-300/40 flex items-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-stone-950 fill-stone-950" />
        <span>नदी में दीया बहाएँ (मनोकामना)</span>
      </motion.button>
    </div>
  );
}
