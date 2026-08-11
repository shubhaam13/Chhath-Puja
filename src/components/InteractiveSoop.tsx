import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SOOP_ITEMS } from '../data/chhathData';
import { SoopItem } from '../types';
import { audioEngine } from '../services/audioSynth';
import { Sparkles, Cookie, Trees, Circle, Banana, Flame, Apple, Info } from 'lucide-react';

interface InteractiveSoopProps {
  onSoopClick?: () => void;
}

export function InteractiveSoop({ onSoopClick }: InteractiveSoopProps) {
  const [selectedItem, setSelectedItem] = useState<SoopItem | null>(null);
  const [showJaiBlessing, setShowJaiBlessing] = useState<boolean>(false);
  const [marigolds, setMarigolds] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleSoopClick = () => {
    audioEngine.playDiyaSpark();
    setShowJaiBlessing(true);
    if (onSoopClick) onSoopClick();

    // Trigger marigold particle burst
    const newPetals = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 160,
      y: -20 - Math.random() * 80,
    }));
    setMarigolds((prev) => [...prev, ...newPetals]);

    setTimeout(() => setShowJaiBlessing(false), 2500);
    setTimeout(() => {
      setMarigolds((prev) => prev.filter((p) => !newPetals.some((n) => n.id === p.id)));
    }, 2000);
  };

  const getItemIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cookie':
        return <Cookie className="w-5 h-5 text-amber-400" />;
      case 'Trees':
        return <Trees className="w-5 h-5 text-emerald-400" />;
      case 'Circle':
        return <Circle className="w-5 h-5 text-amber-200 fill-amber-200/20" />;
      case 'Banana':
        return <Banana className="w-5 h-5 text-yellow-300" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />;
      default:
        return <Apple className="w-5 h-5 text-red-400" />;
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center my-6 px-4">
      {/* Jai Chhathi Maiyya Blessing Glow Popup */}
      <AnimatePresence>
        {showJaiBlessing && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 10 }}
            animate={{ scale: 1.1, opacity: 1, y: -40 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute top-0 z-30 font-yatra text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-400 drop-shadow-[0_0_25px_rgba(245,158,11,0.9)] text-center pointer-events-none"
          >
            जय छठी मईया
          </motion.div>
        )}
      </AnimatePresence>

      {/* Marigold Petals Particle Burst */}
      {marigolds.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.4, rotate: 360 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="absolute z-20 w-3 h-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 pointer-events-none shadow-[0_0_8px_rgba(245,158,11,0.8)]"
        />
      ))}

      {/* CENTRAL BAMBOO SOOP CONTAINER */}
      <div className="relative group cursor-pointer max-w-xl w-full select-none touch-manipulation">
        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSoopClick}
          className="glass-panel-warm rounded-3xl p-6 md:p-8 border-2 border-[#f59e0b]/40 shadow-[0_15px_50px_rgba(234,88,12,0.3)] relative overflow-hidden transition-all duration-300 touch-card"
        >
          {/* Subtle Bamboo Weave Texture Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#78350f_1px,transparent_1px)] [background-size:12px_12px] opacity-15 pointer-events-none" />

          {/* Top Header Label */}
          <div className="flex items-center justify-between border-b border-[#f59e0b]/20 pb-3 mb-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#f59e0b]" />
              <h3 className="font-yatra text-xl md:text-2xl text-[#fef3c7]">
                पवित्र बांस के सूप आ दौरा (प्रसाद)
              </h3>
            </div>
            <span className="text-xs font-devanagari px-3 py-1 rounded-full bg-[#ea580c]/20 text-[#fb923c] border border-[#ea580c]/30 font-medium">
              प्रसाद तैयार बा
            </span>
          </div>

          {/* Visual Illustration of Prasad items in Soop */}
          <div className="relative h-48 md:h-56 bg-gradient-to-b from-[#2a1308]/60 to-[#120804]/90 rounded-2xl border border-[#78350f]/40 p-4 flex flex-col justify-between overflow-hidden">
            {/* Center Glowing Diya Flame */}
            <div className="absolute left-1/2 top-10 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none">
              <div className="w-6 h-10 bg-gradient-to-t from-red-600 via-amber-400 to-yellow-100 rounded-full animate-flame shadow-[0_0_25px_rgba(245,158,11,1)] sm:group-hover:scale-110 transition-transform" />
              <div className="w-10 h-3 bg-[#542308] rounded-b-full border-t border-amber-500/60" />
            </div>

            {/* Sugarcane Stalks Standing behind */}
            <div className="absolute top-2 left-6 right-6 flex justify-between opacity-70 pointer-events-none">
              <div className="w-3 h-36 bg-gradient-to-t from-emerald-800 to-emerald-600 rounded-full border-r border-emerald-400/30 -rotate-12" />
              <div className="w-3 h-36 bg-gradient-to-t from-emerald-800 to-emerald-600 rounded-full border-l border-emerald-400/30 rotate-12" />
            </div>

            {/* Fruits & Prasad Arrangement Grid */}
            <div className="relative z-10 mt-auto grid grid-cols-3 gap-2">
              {SOOP_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItem(item);
                  }}
                  type="button"
                  className="p-2.5 rounded-xl bg-[#2a170d]/80 sm:hover:bg-[#3d2214] active:bg-[#3d2214] active:scale-95 border border-[#f59e0b]/20 sm:hover:border-[#f59e0b]/60 active:border-[#f59e0b]/60 transition-all flex flex-col items-center text-center group/item touch-manipulation select-none min-h-[44px] justify-center cursor-pointer"
                >
                  <div className="mb-1 p-1.5 rounded-lg bg-[#190d07] sm:group-hover/item:scale-110 active:scale-110 transition-transform">
                    {getItemIcon(item.iconName)}
                  </div>
                  <span className="font-devanagari text-xs font-semibold text-[#fef3c7] truncate w-full">
                    {item.nameHindi}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 font-devanagari text-xs text-center text-[#f59e0b]/80">
            💡 किसी भी प्रसाद पर टैप करके उसकी महिमा व सांस्कृतिक महत्व जानें।
          </p>
        </motion.div>
      </div>

      {/* Item Details Dialog */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-warm max-w-md w-full rounded-2xl p-6 border border-[#f59e0b]/40 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedItem(null)}
                type="button"
                className="absolute top-4 right-4 text-[#fef3c7]/70 sm:hover:text-[#fef3c7] active:text-[#fef3c7] text-sm bg-[#2a1308] px-3 py-2 rounded-lg touch-manipulation select-none active:scale-95 min-h-[44px] flex items-center justify-center border border-[#f59e0b]/20 cursor-pointer"
              >
                बंद करें ✕
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#3d1d0e] border border-[#f59e0b]/30">
                  {getItemIcon(selectedItem.iconName)}
                </div>
                <div>
                  <h3 className="font-yatra text-2xl text-[#fef3c7]">
                    {selectedItem.nameHindi}
                  </h3>
                  <p className="font-devanagari text-xs text-[#f59e0b]">
                    {selectedItem.nameBhojpuri}
                  </p>
                </div>
              </div>

              <div className="space-y-3 font-devanagari text-sm">
                <div className="p-3 rounded-xl bg-[#1e0e07]/80 border border-[#78350f]/30">
                  <span className="text-[#f59e0b] font-semibold block mb-1">वर्णन:</span>
                  <p className="text-[#fef3c7]/90 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#1e0e07]/80 border border-[#78350f]/30">
                  <span className="text-[#f59e0b] font-semibold block mb-1">धार्मिक महत्व व प्रतीक:</span>
                  <p className="text-[#fef3c7]/90 leading-relaxed">
                    {selectedItem.symbolism}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
