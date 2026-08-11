import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Radio, Sparkles, Volume2, Award, UtensilsCrossed } from 'lucide-react';
import { audioEngine } from '../services/audioSynth';

export function MemorySection() {
  const [activeStoryTab, setActiveStoryTab] = useState<'passage' | 'thekua_recipe' | 'loudspeaker'>('passage');
  const [isPlayingChime, setIsPlayingChime] = useState(false);

  const triggerSound = () => {
    setIsPlayingChime(true);
    audioEngine.playShankhnaad();
    setTimeout(() => setIsPlayingChime(false), 3300);
  };

  return (
    <section className="w-full max-w-4xl mx-auto my-16 px-4">
      <div className="glass-panel-warm rounded-3xl p-6 md:p-10 border border-[#f59e0b]/35 shadow-2xl relative overflow-hidden text-center">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.15)_0%,transparent_70%)] pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ea580c]/20 border border-[#ea580c]/30 text-[#fb923c] text-xs font-devanagari font-bold mb-4">
          <Heart className="w-3.5 h-3.5 fill-[#ea580c] text-[#ea580c]" />
          <span>संस्कृति आ याद</span>
        </div>

        <h2 className="font-yatra text-3xl md:text-5xl text-[#fef3c7] mb-3">
          कुछ यादें त्योहार से बड़ी होती हैं।
        </h2>

        {/* Tab Switchers */}
        <div className="flex items-center justify-center gap-2 my-6">
          <button
            onClick={() => setActiveStoryTab('passage')}
            className={`px-4 py-2 rounded-xl font-devanagari text-xs font-semibold transition-all border ${
              activeStoryTab === 'passage'
                ? 'bg-[#ea580c] text-stone-950 border-amber-300 font-bold'
                : 'bg-[#21110a] text-[#fef3c7]/70 hover:text-[#fef3c7] border-[#78350f]/30'
            }`}
          >
            घाट की संस्मरण
          </button>

          <button
            onClick={() => setActiveStoryTab('thekua_recipe')}
            className={`px-4 py-2 rounded-xl font-devanagari text-xs font-semibold transition-all border ${
              activeStoryTab === 'thekua_recipe'
                ? 'bg-[#ea580c] text-stone-950 border-amber-300 font-bold'
                : 'bg-[#21110a] text-[#fef3c7]/70 hover:text-[#fef3c7] border-[#78350f]/30'
            }`}
          >
            ठेकुआ का सोंध स्वाद
          </button>

          <button
            onClick={() => setActiveStoryTab('loudspeaker')}
            className={`px-4 py-2 rounded-xl font-devanagari text-xs font-semibold transition-all border ${
              activeStoryTab === 'loudspeaker'
                ? 'bg-[#ea580c] text-stone-950 border-amber-300 font-bold'
                : 'bg-[#21110a] text-[#fef3c7]/70 hover:text-[#fef3c7] border-[#78350f]/30'
            }`}
          >
            लाउडस्पीकर की गूंज
          </button>
        </div>

        {/* Story Tab Content */}
        <AnimatePresence mode="wait">
          {activeStoryTab === 'passage' && (
            <motion.div
              key="passage"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 max-w-2xl mx-auto font-devanagari text-lg md:text-xl text-[#fef3c7]/90 leading-relaxed font-serif"
            >
              <p className="italic text-[#f59e0b]">
                "चार दिन का त्योहार। एक पूरा परिवार। एक घाट। और वो शाम जब पूरा आसमान नारंगी हो जाता है।"
              </p>
              <p className="text-sm md:text-base text-[#fef3c7]/80 leading-relaxed font-normal">
                गाँव का वो कच्चा घाट, जहाँ हफ़्तों पहले से सफाई शुरू हो जाती थी। सिर पर बांस का दौरा उठाए पिता जी, नंगे पाँव आगे-आगे चलते हुए। माँ का साड़ी के पल्लू से सूप ढँकना, और लाउडस्पीकर पर बजता 'केलवा के पात पर उगलें सुरुज देव'… यह सिर्फ एक पर्व नहीं, हमारी पहचान है।
              </p>
            </motion.div>
          )}

          {activeStoryTab === 'thekua_recipe' && (
            <motion.div
              key="recipe"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-left max-w-2xl mx-auto bg-[#180d07]/90 p-5 rounded-2xl border border-[#f59e0b]/30 font-devanagari space-y-3"
            >
              <div className="flex items-center gap-2 text-[#f59e0b] font-bold text-base border-b border-[#f59e0b]/20 pb-2">
                <UtensilsCrossed className="w-5 h-5" />
                <span>पारंपरिक ठेकुआ बनाने का पावन नियम:</span>
              </div>
              <ul className="text-xs md:text-sm text-[#fef3c7]/90 space-y-2 list-disc list-inside">
                <li>शुद्ध गेहूँ के आटे में शुद्ध देसी घी का मोयन और पिसी इलायची-सौंफ मिलाना।</li>
                <li>गुड़ को थोड़े से पानी में घोलकर आटे का कड़ा मांड तैयार करना।</li>
                <li>लकड़ी के नक्काशीदार सांचे (ठेकुआ सांचा) पर दबाकर सुंदर आकार देना।</li>
                <li>पीतल या मिट्टी की कड़ाही में देसी घी में धीमी आँच पर सुनहरा तलना।</li>
              </ul>
            </motion.div>
          )}

          {activeStoryTab === 'loudspeaker' && (
            <motion.div
              key="loudspeaker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-xl mx-auto bg-[#180d07]/90 p-6 rounded-2xl border border-[#f59e0b]/30 font-devanagari flex flex-col items-center text-center space-y-4"
            >
              <Radio className="w-10 h-10 text-[#f59e0b] animate-bounce" />
              <p className="text-sm text-[#fef3c7]/90">
                घाट के ऊँचे पीपल के पेड़ पर बंधा वो भोंपू (लाउडस्पीकर)... जिससे पूरे गाँव में शारदा सिन्हा जी के भोरिया अरघ के गीत गूंजते थे।
              </p>

              <button
                onClick={triggerSound}
                disabled={isPlayingChime}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ea580c] to-[#f59e0b] text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isPlayingChime ? "शंखध्वनि गूंज रही है…" : "शंखनाद ध्वनि सुनें (पावन अनुभव)"}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
