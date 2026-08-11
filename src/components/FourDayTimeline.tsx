import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHHATH_DAYS } from '../data/chhathData';
import { ChhathDay } from '../types';
import { Calendar, Sparkles, CheckCircle2, ChevronRight, Droplets, Utensils, Sunset, Sunrise } from 'lucide-react';

export function FourDayTimeline() {
  const [activeDay, setActiveDay] = useState<ChhathDay>(CHHATH_DAYS[2]); // Default Sandhya Arghya

  const getDayIcon = (dayNum: number) => {
    switch (dayNum) {
      case 1:
        return <Droplets className="w-5 h-5 text-sky-400" />;
      case 2:
        return <Utensils className="w-5 h-5 text-amber-400" />;
      case 3:
        return <Sunset className="w-5 h-5 text-orange-400" />;
      case 4:
        return <Sunrise className="w-5 h-5 text-yellow-300" />;
      default:
        return <Calendar className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section className="w-full max-w-5xl mx-auto my-12 px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ea580c]/20 border border-[#ea580c]/30 text-[#fb923c] text-xs font-devanagari font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>चार दिवसीय महापर्व की यात्रा</span>
        </div>
        <h2 className="font-yatra text-3xl md:text-5xl text-[#fef3c7]">
          छठ पूजा का चार दिन
        </h2>
        <p className="font-devanagari text-sm md:text-base text-[#fef3c7]/70 max-w-xl mx-auto mt-2">
          नहाय-खाय से लेकर उषा अर्घ्य और पारण तक… आस्था और पवित्रता की एक-एक परंपरा।
        </p>
      </div>

      {/* Tabs Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {CHHATH_DAYS.map((day) => {
          const isSelected = activeDay.dayNumber === day.dayNumber;
          return (
            <button
              key={day.dayNumber}
              onClick={() => setActiveDay(day)}
              className={`p-4 rounded-2xl transition-all flex flex-col items-start text-left border cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-br from-[#2e1307] to-[#1a0c06] border-[#f59e0b] shadow-[0_8px_30px_rgba(234,88,12,0.3)] scale-[1.02]'
                  : 'bg-[#140b07]/60 hover:bg-[#20110a] border-[#78350f]/30 text-[#fef3c7]/70'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  isSelected ? 'bg-[#ea580c] text-stone-950' : 'bg-[#2a1308] text-[#f59e0b]'
                }`}>
                  DAY 0{day.dayNumber}
                </span>
                {getDayIcon(day.dayNumber)}
              </div>

              <h4 className="font-yatra text-lg text-[#fef3c7] mb-0.5">
                {day.hindiName}
              </h4>
              <p className="font-devanagari text-xs text-[#f59e0b]/80">
                {day.dateStr}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Day Content Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDay.dayNumber}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="glass-panel-warm rounded-3xl p-6 md:p-8 border border-[#f59e0b]/35 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Glow Accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ea580c]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row gap-6 items-start justify-between border-b border-[#f59e0b]/20 pb-6 mb-6">
            <div>
              <span className="font-devanagari text-xs font-bold text-[#f59e0b] uppercase tracking-wider block mb-1">
                {activeDay.bhojpuriTitle}
              </span>
              <h3 className="font-yatra text-2xl md:text-4xl text-[#fef3c7]">
                {activeDay.hindiName} ({activeDay.dateStr})
              </h3>
            </div>

            <div className="px-4 py-2 rounded-xl bg-[#2a1308]/80 border border-[#f59e0b]/30 text-xs font-devanagari text-[#fef3c7]/90 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
              <span>मुख्य विधान: {activeDay.keyRitual}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 font-devanagari">
              <div className="p-4 rounded-2xl bg-[#1d0e07]/80 border border-[#78350f]/30">
                <h5 className="text-sm font-bold text-[#f59e0b] mb-1">
                  विस्तृत विवरण एवं परंपरा:
                </h5>
                <p className="text-sm text-[#fef3c7]/90 leading-relaxed">
                  {activeDay.description}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1d0e07]/80 border border-[#78350f]/30">
                <h5 className="text-sm font-bold text-[#f59e0b] mb-1">
                  सांस्कृतिक व धार्मिक महत्व:
                </h5>
                <p className="text-sm text-[#fef3c7]/90 leading-relaxed">
                  {activeDay.significance}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-5 rounded-2xl bg-[#120804]/90 border border-[#f59e0b]/25">
              <div>
                <h5 className="font-devanagari text-sm font-bold text-[#f59e0b] mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#f59e0b]" />
                  <span>पारंपरिक पूजा सामग्री एवं प्रसाद:</span>
                </h5>

                <div className="grid grid-cols-2 gap-2">
                  {activeDay.traditionalItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-[#231109] border border-[#78350f]/40 font-devanagari text-xs text-[#fef3c7] flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#f59e0b]/15 flex items-center justify-between text-xs font-devanagari text-[#fef3c7]/60">
                <span>अर्ग्य का पावन समय</span>
                <span className="text-[#f59e0b] font-bold">जय छठी मईया</span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
