import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame } from 'lucide-react';

interface LoadingScreenProps {
  onLoaded: () => void;
}

export function LoadingScreen({ onLoaded }: LoadingScreenProps) {
  const [step, setStep] = useState(0);

  const messages = [
    "घाट सज रहा है…",
    "प्रसाद तैयार है…",
    "घाट पर चलऽ…"
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1000);
    const timer2 = setTimeout(() => setStep(2), 2000);
    const timer3 = setTimeout(() => onLoaded(), 3100);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onLoaded]);

  return (
    <motion.div
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0709] text-[#fef3c7] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.25)_0%,transparent_70%)] animate-pulse-glow" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Diya Icon flame */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.15, 1], opacity: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8 p-4 rounded-full bg-gradient-to-t from-[#ea580c]/30 to-[#f59e0b]/10 border border-[#f59e0b]/30 shadow-[0_0_30px_rgba(245,158,11,0.4)]"
        >
          <Flame className="w-12 h-12 text-[#f59e0b] fill-[#ea580c] animate-flame" />
        </motion.div>

        {/* Title */}
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-yatra text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-[#fef3c7] via-[#f59e0b] to-[#ea580c] tracking-widest mb-3 drop-shadow-[0_4px_20px_rgba(234,88,12,0.5)]"
        >
          छठ
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          className="font-devanagari text-lg md:text-xl text-[#fef3c7]/80 tracking-wide mb-8"
        >
          एक शाम, एक घाट, एक याद।
        </motion.p>

        {/* Step Message */}
        <div className="h-10 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="font-devanagari text-xl md:text-2xl text-[#f59e0b] font-medium"
            >
              {messages[step]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Loading Progress Bar */}
        <div className="w-48 md:w-64 h-1 bg-[#261710] rounded-full overflow-hidden mt-8 border border-[#78350f]/40">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="w-full h-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#fef3c7]"
          />
        </div>
      </div>
    </motion.div>
  );
}
