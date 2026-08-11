import { motion } from 'motion/react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';

export function FinalScreen() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-[70vh] bg-gradient-to-b from-[#070b19] via-[#050814] to-[#02040b] flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden border-t border-[#f59e0b]/20">
      {/* Stars and Night Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12)_0%,transparent_75%)] pointer-events-none" />

      {/* Floating Diya in Quiet River */}
      <div className="relative mb-8 flex flex-col items-center group cursor-pointer" onClick={scrollToTop}>
        <motion.div
          animate={{
            y: [-3, 3, -3],
            rotate: [-1, 1, -1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center"
        >
          {/* Flame */}
          <div className="w-5 h-8 bg-gradient-to-t from-orange-600 via-amber-400 to-yellow-100 rounded-full animate-flame shadow-[0_0_30px_rgba(245,158,11,1)]" />
          {/* Diya Clay Base */}
          <div className="w-10 h-3 bg-[#542308] rounded-b-full border-t border-amber-400/50" />
          {/* Water Shimmer Reflection */}
          <div className="w-14 h-4 bg-amber-500/25 rounded-full blur-xs mt-1" />
        </motion.div>
      </div>

      {/* Nostalgic Closing Passage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto space-y-4 font-devanagari"
      >
        <p className="text-2xl md:text-3xl font-serif text-[#fef3c7]/90 leading-relaxed">
          "कुछ त्योहार मनाए नहीं जाते…"
        </p>
        <p className="text-2xl md:text-3xl font-serif text-[#f59e0b] font-bold leading-relaxed">
          "याद किए जाते हैं।"
        </p>

        <div className="pt-6">
          <h1 className="font-yatra text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-400 tracking-wider">
            छठ
          </h1>
          <p className="font-devanagari text-xl md:text-2xl text-[#fef3c7] font-semibold mt-2">
            जय छठी मईया!
          </p>
        </div>

        {/* Scroll Back Button */}
        <div className="pt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#ea580c] text-stone-950 font-bold text-sm shadow-[0_0_25px_rgba(245,158,11,0.5)] flex items-center gap-2 mx-auto cursor-pointer border border-amber-200/40"
          >
            <ArrowUp className="w-4 h-4 text-stone-950" />
            <span>घाट पर वापस चलें (शीर्ष पर जाएँ)</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Footer Cultural Metadata */}
      <div className="mt-16 pt-8 border-t border-[#f59e0b]/10 text-xs font-devanagari text-[#fef3c7]/50 flex flex-col sm:flex-row items-center gap-4">
        <span>छठ पूजा — बिहार आ पूर्वांचल के महापर्व</span>
        <span className="hidden sm:inline">•</span>
        <span>एक शाम, एक घाट, एक याद।</span>
      </div>
    </section>
  );
}
