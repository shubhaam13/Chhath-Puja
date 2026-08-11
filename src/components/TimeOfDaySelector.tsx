import { motion } from 'motion/react';
import { TIME_PHASES } from '../data/chhathData';
import { TimePhaseConfig, TimePhaseId } from '../types';
import { Sun, Sunset, Sunrise, Moon, Clock, Sparkles } from 'lucide-react';

interface TimeOfDaySelectorProps {
  currentPhase: TimePhaseConfig;
  onPhaseChange: (phase: TimePhaseConfig) => void;
  onActivateSandhyaArghya: () => void;
  onActivateUshaArghya: () => void;
}

export function TimeOfDaySelector({
  currentPhase,
  onPhaseChange,
  onActivateSandhyaArghya,
  onActivateUshaArghya,
}: TimeOfDaySelectorProps) {
  return (
    <div className="w-full max-w-5xl mx-auto my-8 px-4">
      <div className="glass-panel-warm rounded-3xl p-5 md:p-6 border border-[#f59e0b]/30 shadow-2xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-[#f59e0b]/20">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#f59e0b]" />
              <h3 className="font-yatra text-xl md:text-2xl text-[#fef3c7]">
                घाट का समय चक्र (समय परिवर्तन)
              </h3>
            </div>
            <p className="font-devanagari text-xs text-[#fef3c7]/70 mt-1">
              वर्तमान अवस्था: <span className="text-[#f59e0b] font-bold">{currentPhase.subLabel} ({currentPhase.timeDisplay})</span>
            </p>
          </div>

          {/* Quick Mode Toggles */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onActivateSandhyaArghya}
              type="button"
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-devanagari font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border min-h-[44px] touch-manipulation select-none active:scale-95 ${
                currentPhase.id === 'sandhya_arghya'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-stone-950 border-amber-300 shadow-[0_0_15px_rgba(234,88,12,0.6)]'
                  : 'bg-[#2a1308]/80 text-[#fef3c7] sm:hover:bg-[#3d1d0c] active:bg-[#3d1d0c] border-[#78350f]/40'
              }`}
            >
              <Sunset className="w-4 h-4 text-amber-300" />
              <span>संध्या अर्घ्य मोड</span>
            </button>

            <button
              onClick={onActivateUshaArghya}
              type="button"
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-devanagari font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border min-h-[44px] touch-manipulation select-none active:scale-95 ${
                currentPhase.id === 'usha_arghya'
                  ? 'bg-gradient-to-r from-rose-600 via-amber-500 to-yellow-400 text-stone-950 border-amber-200 shadow-[0_0_15px_rgba(244,63,94,0.6)]'
                  : 'bg-[#2a1308]/80 text-[#fef3c7] sm:hover:bg-[#3d1d0c] active:bg-[#3d1d0c] border-[#78350f]/40'
              }`}
            >
              <Sunrise className="w-4 h-4 text-amber-200" />
              <span>उषा अर्घ्य मोड</span>
            </button>
          </div>
        </div>

        {/* Timeline Buttons Horizontal Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none touch-manipulation">
          {TIME_PHASES.map((phase) => {
            const isActive = currentPhase.id === phase.id;
            return (
              <button
                key={phase.id}
                onClick={() => onPhaseChange(phase)}
                type="button"
                className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl transition-all flex flex-col items-center min-w-[105px] border cursor-pointer touch-manipulation select-none min-h-[44px] justify-center active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-b from-[#ea580c]/30 to-[#f59e0b]/20 border-[#f59e0b] shadow-[0_0_15px_rgba(245,158,11,0.4)] scale-105'
                    : 'bg-[#180d08]/60 sm:hover:bg-[#28160e] active:bg-[#28160e] border-[#78350f]/20 opacity-75 sm:hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-1 mb-1">
                  {phase.isSunVisible ? (
                    phase.id.includes('usha') || phase.id.includes('sunrise') ? (
                      <Sunrise className="w-3.5 h-3.5 text-amber-300" />
                    ) : (
                      <Sunset className="w-3.5 h-3.5 text-orange-400" />
                    )
                  ) : phase.isMoonVisible ? (
                    <Moon className="w-3.5 h-3.5 text-blue-300" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-200" />
                  )}
                  <span className="font-mono text-xs font-bold text-[#fef3c7]">
                    {phase.timeDisplay}
                  </span>
                </div>
                <span className="font-devanagari text-[11px] text-[#f59e0b] truncate w-full text-center">
                  {phase.subLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
