import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { GhatSceneCanvas } from './components/GhatSceneCanvas';
import { InteractiveSoop } from './components/InteractiveSoop';
import { TimeOfDaySelector } from './components/TimeOfDaySelector';
import { RotatingNostalgia } from './components/RotatingNostalgia';
import { FourDayTimeline } from './components/FourDayTimeline';
import { MemorySection } from './components/MemorySection';
import { GhatRadioPlayer } from './components/GhatRadioPlayer';
import { FloatingDiyaWishModal } from './components/FloatingDiyaWishModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { FinalScreen } from './components/FinalScreen';
import { TIME_PHASES } from './data/chhathData';
import { FloatingDiya, TimePhaseConfig } from './types';
import { Sparkles, MapPin, Sunset, Music } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPhase, setCurrentPhase] = useState<TimePhaseConfig>(TIME_PHASES[2]); // Default Sandhya Arghya
  const [isArghyaActive, setIsArghyaActive] = useState(false);
  const [floatingDiyas, setFloatingDiyas] = useState<FloatingDiya[]>([
    {
      id: 'default-1',
      name: 'सुनीता देवी',
      wish: 'परिवार के सब लोग निरोग आ खुश रहें।',
      xPercentage: 25,
      speed: 1,
      glowColor: '#f59e0b',
      createdAt: Date.now(),
    },
    {
      id: 'default-2',
      name: 'अमित कुमार, पटना',
      wish: 'जय छठी मईया! देश-दुनिया में शांति बने रहे।',
      xPercentage: 55,
      speed: 1.2,
      glowColor: '#f59e0b',
      createdAt: Date.now(),
    },
  ]);

  const [isDiyaModalOpen, setIsDiyaModalOpen] = useState(false);
  const [isEggOpen, setIsEggOpen] = useState(false);

  // Activate Sandhya Arghya Mode
  const handleActivateSandhyaArghya = useCallback(() => {
    setCurrentPhase(TIME_PHASES[2]); // 05:30 PM Sandhya Arghya
    setIsArghyaActive(true);

    // Scroll directly to interactive River Ghat Canvas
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

    // Scroll directly to interactive River Ghat Canvas
    const canvasEl = document.getElementById('ghat-canvas-section');
    if (canvasEl) {
      canvasEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    setTimeout(() => setIsArghyaActive(false), 8000);
  }, []);

  const handleAddDiya = (newDiya: FloatingDiya) => {
    setFloatingDiyas((prev) => [newDiya, ...prev]);
  };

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
          {/* Top Ambient Vignette Background Gradient */}
          <div className="absolute top-0 left-0 right-0 h-[100vh] bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.2)_0%,transparent_70%)] pointer-events-none z-10" />

          {/* MAIN HERO VIEWPORT */}
          <header className="relative min-h-screen flex flex-col justify-between pt-6 pb-12 px-4 sm:px-8 max-w-7xl mx-auto z-20">
            {/* Top Minimal Branding Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 w-full border-b border-[#f59e0b]/20 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#21110a] border border-[#f59e0b]/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                  <Sparkles className="w-5 h-5 text-[#f59e0b]" />
                </div>
                <div>
                  <h2 className="font-yatra text-lg sm:text-xl text-[#fef3c7] leading-none">
                    छठ महापर्व
                  </h2>
                  <p className="font-devanagari text-[11px] text-[#f59e0b]/80">
                    बिहार / पूर्वांचल
                  </p>
                </div>
              </div>

              {/* Top Presence & Environmental Status Indicators */}
              <div className="flex items-center gap-2.5 text-xs font-devanagari text-[#fef3c7]/80">
                {/* LIVE PRESENCE INDICATOR */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1e0e07]/90 border border-[#f59e0b]/30 shadow-[0_0_12px_rgba(245,158,11,0.25)] select-none">
                  <span className="w-2 h-2 rounded-full bg-[#ff4e00] animate-ping" />
                  <span className="font-mono text-[11px] font-bold text-[#f59e0b] uppercase tracking-wider">
                    ● GHAT RADIO LIVE
                  </span>
                </div>

                <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1e0e07]/80 border border-[#f59e0b]/20">
                  <MapPin className="w-3.5 h-3.5 text-[#f59e0b]" />
                  <span>घाट नंबर 03</span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1e0e07]/80 border border-[#f59e0b]/20">
                  <Sunset className="w-3.5 h-3.5 text-orange-400" />
                  <span>{currentPhase.subLabel}: {currentPhase.timeDisplay}</span>
                </div>
              </div>
            </div>

            {/* HERO TYPOGRAPHY CENTER */}
            <div className="my-auto py-6 sm:py-10 text-center flex flex-col items-center">
              <motion.div
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="w-full max-w-4xl px-2"
              >
                {/* Large Elegant Devanagari Title */}
                <h1 className="font-yatra text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] text-transparent bg-clip-text bg-gradient-to-b from-[#fef3c7] via-[#f59e0b] to-[#ea580c] tracking-widest drop-shadow-[0_10px_40px_rgba(234,88,12,0.6)] leading-none my-2 select-none">
                  छठ
                </h1>

                {/* Subtitle */}
                <p className="font-devanagari text-xl sm:text-3xl md:text-4xl text-[#fef3c7] font-serif font-semibold tracking-wide mt-2">
                  एक शाम, एक घाट, एक याद।
                </p>

                {/* Bihari Nostalgic Callout */}
                <p className="font-devanagari text-base sm:text-xl text-[#f59e0b] mt-3 italic font-medium">
                  "घाट पर चलऽ… सूरज डूबे वाला बा।"
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={handleActivateSandhyaArghya}
                    aria-label="छठ पूजा अनुभव"
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#ea580c] text-stone-950 font-devanagari font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(234,88,12,0.6)] hover:brightness-110 active:scale-95 transition-all cursor-pointer min-h-[44px] flex items-center justify-center touch-manipulation"
                  >
                    🌅 छठ पूजा अनुभव
                  </button>

                  <button
                    onClick={() => {
                      const el = document.getElementById('ghat-radio-section');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    aria-label="घाट रेडियो सुनें"
                    className="px-6 py-3 rounded-full bg-[#21110a] hover:bg-[#381c11] text-[#fef3c7] font-devanagari font-bold text-xs sm:text-sm border border-[#f59e0b]/40 active:scale-95 transition-all flex items-center gap-2 cursor-pointer min-h-[44px] justify-center touch-manipulation"
                  >
                    <Music className="w-4 h-4 text-[#f59e0b]" />
                    <span>घाट रेडियो सुनें</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Scroll Indicator Arrow */}
            <div className="text-center pt-4">
              <span className="font-devanagari text-xs text-[#f59e0b]/80 animate-bounce block">
                ↓ घाट पर प्रवेश करें
              </span>
            </div>
          </header>

          {/* SECTION 1: INTERACTIVE GHAT CANVAS ENVIRONMENT */}
          <section className="relative w-full z-20 my-4">
            <GhatSceneCanvas
              timeConfig={currentPhase}
              floatingDiyas={floatingDiyas}
              onLightDiyaRequested={() => setIsDiyaModalOpen(true)}
              onEggTriggered={() => setIsEggOpen(true)}
              isArghyaActive={isArghyaActive}
            />
          </section>

          {/* TIME OF DAY SELECTOR */}
          <section className="relative z-20">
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

          {/* LIGHT A DIYA MODAL */}
          <FloatingDiyaWishModal
            isOpen={isDiyaModalOpen}
            onClose={() => setIsDiyaModalOpen(false)}
            onAddDiya={handleAddDiya}
          />

          {/* KEYBOARD SHORTCUTS & EASTER EGG MODAL */}
          <KeyboardShortcutsModal
            onLightDiya={() => setIsDiyaModalOpen(true)}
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
