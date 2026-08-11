import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Sparkles, Send } from 'lucide-react';
import { FloatingDiya } from '../types';
import { audioEngine } from '../services/audioSynth';

interface FloatingDiyaWishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDiya: (diya: FloatingDiya) => void;
}

export function FloatingDiyaWishModal({
  isOpen,
  onClose,
  onAddDiya,
}: FloatingDiyaWishModalProps) {
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim()) return;

    audioEngine.playDiyaSpark();

    const newDiya: FloatingDiya = {
      id: Date.now().toString(),
      name: name.trim() || 'छठी मईया के भक्त',
      wish: wish.trim(),
      xPercentage: 15 + Math.random() * 70, // 15% - 85%
      speed: 0.8 + Math.random() * 0.5,
      glowColor: '#f59e0b',
      createdAt: Date.now(),
    };

    onAddDiya(newDiya);
    setName('');
    setWish('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="glass-panel-warm max-w-md w-full rounded-3xl p-6 md:p-8 border border-[#f59e0b]/40 shadow-2xl relative"
        >
          {/* Flame Header Icon */}
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-gradient-to-t from-[#ea580c]/30 to-amber-500/10 border border-amber-400/40">
              <Flame className="w-8 h-8 text-[#f59e0b] animate-flame" />
            </div>
          </div>

          <h3 className="font-yatra text-2xl text-[#fef3c7] text-center mb-1">
            गंगाजी में पावन दीया अर्पित करें
          </h3>
          <p className="font-devanagari text-xs text-[#f59e0b]/80 text-center mb-6">
            छठी मईया के पावन चरणों में अपनी मनोकामना व प्रार्थना लिखकर दीया प्रवाहित करें।
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 font-devanagari">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7]/80 mb-1">
                आपका नाम (ऐच्छिक):
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="उदा. राहुल, पटना"
                className="w-full px-4 py-2.5 rounded-xl bg-[#1d0e07] border border-[#78350f]/50 text-[#fef3c7] text-sm focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7]/80 mb-1">
                मनोकामना / प्रार्थना: *
              </label>
              <textarea
                required
                rows={3}
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                placeholder="उदा. परिवार की सुख-समृद्धि, उत्तम स्वास्थ्य और छठी मईया की कृपा बनी रहे..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#1d0e07] border border-[#78350f]/50 text-[#fef3c7] text-sm focus:outline-none focus:border-[#f59e0b] resize-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-[#2a1308] hover:bg-[#3d1d0c] text-[#fef3c7]/70 text-xs font-semibold transition-colors border border-[#78350f]/40"
              >
                रद्द करें
              </button>

              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#ea580c] text-stone-950 text-xs font-bold transition-all shadow-[0_0_15px_rgba(245,158,11,0.5)] flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95"
              >
                <Send className="w-3.5 h-3.5 fill-stone-950" />
                <span>दीया प्रवाहित करें</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
