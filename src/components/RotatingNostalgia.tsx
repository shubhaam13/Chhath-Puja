import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NOSTALGIC_QUOTES } from '../data/chhathData';
import { Sparkles, Quote } from 'lucide-react';

export function RotatingNostalgia() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto my-6 px-4">
      <div className="relative glass-panel rounded-2xl p-4 md:p-5 border border-[#f59e0b]/25 shadow-lg flex items-center justify-center text-center overflow-hidden min-h-[85px]">
        {/* Background glow accent */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ea580c]/10 to-transparent pointer-events-none" />

        <Quote className="absolute left-3 top-3 w-5 h-5 text-[#f59e0b]/20 pointer-events-none" />

        <div className="relative z-10 px-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="font-devanagari text-lg md:text-xl font-medium text-[#fef3c7] leading-snug tracking-wide"
            >
              "{NOSTALGIC_QUOTES[index]}"
            </motion.p>
          </AnimatePresence>
        </div>

        <Sparkles className="absolute right-3 bottom-3 w-4 h-4 text-[#f59e0b]/30 pointer-events-none" />
      </div>
    </div>
  );
}
