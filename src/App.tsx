import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { ChhathGhatHeroBackground } from './components/ChhathGhatHeroBackground';
import { GhatSceneCanvas } from './components/GhatSceneCanvas';
import { InteractiveSoop } from './components/InteractiveSoop';
import { TimeOfDaySelector } from './components/TimeOfDaySelector';
import { RotatingNostalgia } from './components/RotatingNostalgia';
import { FourDayTimeline } from './components/FourDayTimeline';
import { MemorySection } from './components/MemorySection';
import { GhatRadioPlayer } from './components/GhatRadioPlayer';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { FinalScreen } from './components/FinalScreen';
import { TIME_PHASES } from './data/chhathData';
import { TimePhaseConfig } from './types';
import { Sparkles, MapPin, Sunset, Music } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPhase, setCurrentPhase] = useState<TimePhaseConfig>(TIME_PHASES[2]); // Default Sandhya Arghya
  const [isArghyaActive, setIsArghyaActive] = useState(false);
  const [isEggOpen, setIsEggOpen] = useState(false);

  // Activate Sandhya Arghya Mode
  const handleActivateSandhyaArghya = useCallback(() => {
    setCurrentPhase(TIME_PHASES[2]); // 05:30 PM Sandhya Arghya
    setIsArghyaActive(true);

    const canvasEl = document.getElementById('ghat-canvas-section');
    if (canvasEl) {
      canvasEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    setTimeout(() => setIsArghyaActive(false), 8000);
  }, []);

  // Activate Usha Arghya Mode
  const handleActivateUshaArghya = useCallback(() => {
    setCurrentPhase(TIME_PHASES[7]); // 05:30 AM Usha Arghya
    setIsArghyaActive(true);

    const canvasEl = document.getElementById('ghat-canvas-section');
    if (canvasEl) {
      canvasEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    setTimeout(() => setIsArghyaActive(false), 8000);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09070a] text-[#fef3c7] font-mukta overflow-x-hidden selection:bg-[#ea580c]/30 selection:text-amber-200">
      {/* Loading Screen Overlay */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative pb-24"
        >
          {/* HERO BACKGROUND IMAGE LAYER WITH OVERLAY */}
          <ChhathGhatHeroBackground />

          {/* MAIN HERO VIEWPORT */}
          <header className="relative min-h-[100dvh] flex flex-col justify-between pt-4 pb-6 sm:pt-6 sm:pb-8 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto z-20">
            {/* Top Minimal Branding Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 w-full border-b border-[#f59e0b]/20 pb-3 sm:pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 sm:p-2 rounded-xl bg-[#21110a] border border-[#f59e0b]/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#f59e0b]" />
                </div>
                <div>
                  <h2 className="font-yatra text-base sm:text-lg lg:text-xl text-[#fef3c7] leading-none">
                    छठ महापर्व
                  </h2>
                  <p className="font-devanagari text-[10px] sm:text-[11px] text-[#f59e0b]/80">
                    बिहार / पूर्वांचल
                  </p>
                </div>
              </div>

              {/* Top Presence & Environmental Status Indicators */}
              <div className="flex items-center flex-wrap justify-end gap-2 sm:gap-2.5 text-xs font-devanagari text-[#fef3c7]/80">
                {/* LIVE PRESENCE INDICATOR */}
                <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#1e0e07]/90 border border-[#f59e0b]/30 shadow-[0_0_12px_rgba(245,158,11,0.25)] select-none">
                  <span className="w-2 h-2 rounded-full bg-[#ff4e00] animate-ping" />
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#f59e0b] uppercase tracking-wider whitespace-nowrap">
                    ● GHAT RADIO LIVE
                  </span>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#1e0e07]/80 border border-[#f59e0b]/20 whitespace-nowrap">
                  <MapPin className="w-3.5 h-3.5 text-[#f59e0b]" />
                  <span>घाट नंबर 03</span>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#1e0e07]/80 border border-[#f59e0b]/20 whitespace-nowrap">
                  <Sunset className="w-3.5 h-3.5 text-orange-400" />
                  <span>{currentPhase.subLabel}: {currentPhase.timeDisplay}</span>
                </div>
              </div>
            </div>

            {/* HERO TYPOGRAPHY CENTER */}
            <div className="my-auto py-3 sm:py-6 text-center flex flex-col items-center relative w-full max-w-4xl mx-auto">
              {/* Left Stone Inscription (Pillar Card) */}
              <div className="hidden xl:block absolute -left-12 lg:-left-16 xl:-left-20 top-1/2 -translate-y-1/2 p-3.5 rounded-2xl bg-[#1a0c06]/85 border-2 border-[#f59e0b]/40 text-left w-40 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.8)] pointer-events-none select-none">
                <p className="font-devanagari text-sm font-bold text-[#fef3c7] leading-snug">
                  छठी मईया<br />सब पर<br />कृपा करी ❤️
                </p>
                <div className="border-t border-[#f59e0b]/30 my-1.5 pt-1">
                  <span className="text-[10px] text-[#f59e0b] font-mono block">घाट नंबर 03</span>
                </div>
              </div>

              {/* Right Stone Inscription (Pillar Card) */}
              <div className="hidden xl:block absolute -right-12 lg:-right-16 xl:-right-20 top-1/2 -translate-y-1/2 p-3.5 rounded-2xl bg-[#1a0c06]/85 border-2 border-[#f59e0b]/40 text-right w-40 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.8)] pointer-events-none select-none">
                <p className="font-devanagari text-sm font-bold text-[#fef3c7] leading-snug">
                  जय<br />छठी मईया ❤️
                </p>
                <div className="border-t border-[#f59e0b]/30 my-1.5 pt-1">
                  <span className="text-[10px] text-[#f59e0b] font-mono block">महापर्व २०२४</span>
                </div>
              </div>

              <motion.div
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="w-full px-2"
              >
                {/* Poster Header Tag with Rule Lines */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 w-full max-w-xl mx-auto my-1 text-[#f59e0b]">
                  <div className="h-[1px] flex-1 max-w-[60px] sm:max-w-[100px] bg-gradient-to-r from-transparent to-[#f59e0b]" />
                  <span className="text-[9px] sm:text-[11px] md:text-xs font-mono uppercase tracking-[0.15em] sm:tracking-[0.22em] text-[#f59e0b] font-semibold whitespace-nowrap">
                    CHHATH PUJA • BIHAR / PURVANCHAL • INDIA
                  </span>
                  <div className="h-[1px] flex-1 max-w-[60px] sm:max-w-[100px] bg-gradient-to-l from-transparent to-[#f59e0b]" />
                </div>

                {/* Sun Motif */}
                <div className="flex justify-center items-center my-1 sm:my-2">
                  <svg className="w-8 h-4 sm:w-10 sm:h-5 text-[#fef08a] drop-shadow-[0_0_12px_rgba(245,158,11,0.9)]" viewBox="0 0 100 50">
                    <path d="M 20 45 A 30 30 0 0 1 80 45 Z" fill="currentColor" />
                    <line x1="50" y1="12" x2="50" y2="2" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <line x1="28" y1="20" x2="20" y2="12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <line x1="72" y1="20" x2="80" y2="12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <line x1="12" y1="36" x2="2" y2="30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <line x1="88" y1="36" x2="98" y2="30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Large Brush Calligraphy Title "छठ" */}
                <h1 className="font-yatra text-6xl sm:text-8xl md:text-9xl lg:text-[7.5rem] xl:text-[8.5rem] text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#fef08a] to-[#f59e0b] tracking-wider drop-shadow-[0_12px_45px_rgba(234,88,12,0.8)] leading-none my-1 sm:my-2 select-none">
                  छठ
                </h1>

                {/* Subtitle */}
                <h2 className="font-devanagari text-xl sm:text-3xl md:text-4xl lg:text-5xl text-[#ffffff] font-bold tracking-wide mt-1 sm:mt-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] leading-snug px-2">
                  एक शाम, एक घाट, एक याद !
                </h2>

                {/* Bihari Phrase with Flourishes */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 my-3 sm:my-4 w-full max-w-xl mx-auto px-2">
                  <div className="hidden sm:block h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#f59e0b]/50 to-[#f59e0b]" />
                  <span className="text-[#f59e0b] text-xs hidden sm:inline">❖</span>
                  <p className="font-devanagari text-sm sm:text-lg md:text-xl text-[#fef3c7] font-medium italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] whitespace-nowrap sm:whitespace-normal">
                    घाट पर चलऽ… सूरज डूबे वाला बा।
                  </p>
                  <span className="text-[#f59e0b] text-xs hidden sm:inline">❖</span>
                  <div className="hidden sm:block h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#f59e0b]/50 to-[#f59e0b]" />
                </div>

                {/* Action Buttons */}
                <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full px-2">
                  <button
                    onClick={handleActivateSandhyaArghya}
                    type="button"
                    aria-label="छठ पूजा अनुभव"
                    className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#ea580c] text-stone-950 font-devanagari font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(234,88,12,0.6)] sm:hover:brightness-110 active:brightness-110 active:scale-95 transition-all cursor-pointer min-h-[44px] flex items-center justify-center touch-manipulation select-none"
                  >
                    🌅 छठ पूजा अनुभव
                  </button>

                  <button
                    onClick={() => {
                      const el = document.getElementById('ghat-radio-section');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    type="button"
                    aria-label="घाट रेडियो सुनें"
                    className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#21110a]/90 sm:hover:bg-[#381c11] active:bg-[#381c11] text-[#fef3c7] font-devanagari font-bold text-xs sm:text-sm border border-[#f59e0b]/40 active:scale-95 transition-all flex items-center gap-2 cursor-pointer min-h-[44px] justify-center touch-manipulation select-none backdrop-blur-sm"
                  >
                    <Music className="w-4 h-4 text-[#f59e0b]" />
                    <span>घाट रेडियो सुनें</span>
                  </button>
                </div>

                {/* Signature Signoff */}
                <div className="mt-5 sm:mt-8 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#f59e0b]/80 block">With Love</span>
                  <p className="font-serif italic text-sm sm:text-base font-semibold text-[#fef3c7] tracking-wider mt-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                    Shubham Kumar
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Scroll Indicator Arrow */}
            <div className="text-center pt-2 pb-2 sm:pt-4 sm:pb-4">
              <button
                onClick={() => {
                  document.getElementById('ghat-canvas-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                type="button"
                aria-label="घाट पर प्रवेश करें"
                className="font-devanagari text-xs text-[#f59e0b]/80 sm:hover:text-[#f59e0b] active:text-[#f59e0b] animate-bounce inline-flex items-center gap-1 cursor-pointer px-3 py-2 touch-manipulation select-none min-h-[44px]"
              >
                ↓ घाट पर प्रवेश करें
              </button>
            </div>
          </header>

          {/* VISUAL GHAT CANVAS SECTION WITH MODE GRADIENTS */}
          <section className="relative w-full z-20 my-6 max-w-7xl mx-auto px-4 sm:px-8">
            <GhatSceneCanvas
              timeConfig={currentPhase}
              floatingDiyas={[]}
              onLightDiyaRequested={() => {}}
              onEggTriggered={() => setIsEggOpen(true)}
              isArghyaActive={isArghyaActive}
            />
          </section>

          {/* TIME OF DAY & ARGHYA MODE SELECTOR */}
          <section id="time-selector-section" className="relative z-20">
            <TimeOfDaySelector
              currentPhase={currentPhase}
              onPhaseChange={setCurrentPhase}
              onActivateSandhyaArghya={handleActivateSandhyaArghya}
              onActivateUshaArghya={handleActivateUshaArghya}
            />
          </section>

          {/* ROTATING NOSTALGIC QUOTES */}
          <section className="relative z-20">
            <RotatingNostalgia />
          </section>

          {/* CENTRAL INTERACTIVE SOOP & PRASAD */}
          <section className="relative z-20">
            <InteractiveSoop
              onSoopClick={() => {
                // optional extra callback
              }}
            />
          </section>

          {/* SECTION 2: EMOTIONAL MEMORY PASSAGE */}
          <section className="relative z-20">
            <MemorySection />
          </section>

          {/* SECTION 3: FOUR-DAY CHHATH TIMELINE */}
          <section className="relative z-20">
            <FourDayTimeline />
          </section>

          {/* SECTION 4: GHAT RADIO ANCHOR & GRAMOPHONE PLAYER */}
          <section className="relative z-20">
            <GhatRadioPlayer />
          </section>

          {/* FINAL QUIET SCREEN */}
          <section className="relative z-20 mt-16">
            <FinalScreen />
          </section>

          {/* KEYBOARD SHORTCUTS & EASTER EGG MODAL */}
          <KeyboardShortcutsModal
            onLightDiya={() => {}}
            onToggleMusic={() => {
              // triggers play/pause via space or button
            }}
            onActivateArghya={handleActivateSandhyaArghya}
            isEggOpen={isEggOpen}
            onCloseEgg={() => setIsEggOpen(false)}
          />
        </motion.div>
      )}
    </div>
  );
}
