import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Keyboard, Sparkles } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  onLightDiya: () => void;
  onToggleMusic: () => void;
  onActivateArghya: () => void;
  isEggOpen: boolean;
  onCloseEgg: () => void;
}

export function KeyboardShortcutsModal({
  onLightDiya,
  onToggleMusic,
  onActivateArghya,
  isEggOpen,
  onCloseEgg,
}: KeyboardShortcutsModalProps) {
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts inside text inputs
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      const key = e.key.toUpperCase();
      if (key === 'G') {
        onLightDiya();
      } else if (key === 'M') {
        onToggleMusic();
      } else if (key === 'A') {
        onActivateArghya();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onLightDiya, onToggleMusic, onActivateArghya]);

  return (
    <>
      {/* Shortcut Indicator Tag top right */}
      <div className="fixed top-4 right-4 z-40 hidden md:flex items-center gap-2">
        <button
          onClick={() => setShowGuide(!showGuide)}
          className="glass-panel px-3 py-1.5 rounded-full text-xs font-devanagari text-[#fef3c7]/80 border border-[#f59e0b]/30 hover:border-[#f59e0b] transition-all flex items-center gap-1.5 shadow-lg"
        >
          <Keyboard className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span>कीबोर्ड शॉर्टकट (G, M, A)</span>
        </button>
      </div>

      {/* Guide Dialog */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setShowGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-warm max-w-sm w-full rounded-2xl p-5 border border-[#f59e0b]/40 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#f59e0b]/20 mb-3">
                <h4 className="font-yatra text-lg text-[#fef3c7]">कीबोर्ड शॉर्टकट निर्देश</h4>
                <button
                  onClick={() => setShowGuide(false)}
                  className="text-xs text-[#fef3c7]/60 hover:text-[#fef3c7]"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 font-devanagari text-xs text-[#fef3c7]">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d0e07]">
                  <span>दीया प्रज्वलित करें / प्रवाहित करें:</span>
                  <kbd className="px-2 py-1 rounded bg-[#ea580c] text-stone-950 font-mono font-bold">G</kbd>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d0e07]">
                  <span>घाट रेडियो प्ले/पॉज करें:</span>
                  <kbd className="px-2 py-1 rounded bg-[#ea580c] text-stone-950 font-mono font-bold">M</kbd>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d0e07]">
                  <span>संध्या अर्घ्य मोड चालू करें:</span>
                  <kbd className="px-2 py-1 rounded bg-[#ea580c] text-stone-950 font-mono font-bold">A</kbd>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EASTER EGG REVEAL MODAL */}
      <AnimatePresence>
        {isEggOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="glass-panel-warm max-w-md w-full rounded-3xl p-8 border-2 border-amber-400/60 shadow-[0_0_50px_rgba(245,158,11,0.7)] text-center relative overflow-hidden"
            >
              <div className="p-3 rounded-full bg-gradient-to-t from-amber-500/30 to-orange-500/10 inline-block mb-3 border border-amber-300/40">
                <Sparkles className="w-8 h-8 text-[#f59e0b] animate-pulse" />
              </div>

              <h3 className="font-yatra text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-400 mb-2">
                "अगले साल फिर घाट पर मिलब।"
              </h3>

              <p className="font-yatra text-2xl text-[#fef3c7] mt-3">
                जय छठी मईया! 🙏
              </p>

              <button
                onClick={onCloseEgg}
                className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f59e0b] text-stone-950 font-devanagari font-bold text-xs"
              >
                घाट पर वापस चलें
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
