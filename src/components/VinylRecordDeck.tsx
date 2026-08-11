import React from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, ListMusic, Disc, Radio, ChevronDown, ChevronUp } from 'lucide-react';

interface VinylRecordDeckProps {
  isPlaying: boolean;
  isReady: boolean;
  currentTrackTitle: string;
  currentArtist: string;
  currentTrackIndex: number;
  totalTracks: number;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  playerStatusText: string;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSeek: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleMute: () => void;
  onOpenPlaylist: () => void;
  compact?: boolean;
  isMinimized?: boolean;
  onToggleMinimize?: () => void;
}

export function VinylRecordDeck({
  isPlaying,
  isReady,
  currentTrackTitle,
  currentArtist,
  currentTrackIndex,
  totalTracks,
  currentTime,
  duration,
  isMuted,
  playerStatusText,
  onPlayPause,
  onNext,
  onPrevious,
  onSeek,
  onToggleMute,
  onOpenPlaylist,
  compact = false,
  isMinimized = false,
  onToggleMinimize,
}: VinylRecordDeckProps) {
  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds <= 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (compact) {
    if (isMinimized) {
      return (
        <div className="glass-panel-warm rounded-full px-4 py-2 border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.85)] backdrop-blur-2xl flex items-center justify-between gap-3 text-xs select-none touch-manipulation">
          <button
            onClick={onPlayPause}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer group active:scale-95 transition-transform"
            aria-label={isPlaying ? 'पॉज करें' : 'प्ले करें'}
          >
            <div
              className={`w-8 h-8 rounded-full bg-gradient-to-tr from-[#ea580c] to-[#ff4e00] flex items-center justify-center flex-shrink-0 text-white shadow-md ${
                isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
              }`}
            >
              <Disc className="w-4 h-4 text-amber-200" />
            </div>
            <div className="min-w-0 text-left">
              <span className="font-devanagari font-semibold text-white truncate block max-w-[130px] sm:max-w-[200px] text-xs">
                {currentTrackTitle}
              </span>
              <span className="text-[10px] text-[#ff4e00] font-mono block uppercase tracking-wider font-bold">
                {playerStatusText}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={onPlayPause}
              disabled={!isReady}
              aria-label={isPlaying ? 'पॉज करें' : 'प्ले करें'}
              className="p-2.5 rounded-full bg-[#ff4e00] text-white sm:hover:bg-[#ff6a20] active:bg-[#ff6a20] active:scale-95 transition-all cursor-pointer shadow-md min-w-[40px] min-h-[40px] flex items-center justify-center touch-manipulation select-none"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
            </button>
            {onToggleMinimize && (
              <button
                onClick={onToggleMinimize}
                title="प्लेयर खोलें"
                aria-label="प्लेयर खोलें"
                className="p-2.5 rounded-full bg-white/10 sm:hover:bg-white/20 active:bg-white/25 text-white active:scale-95 transition-all cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center touch-manipulation select-none"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="glass-panel-warm rounded-2xl p-3 sm:p-4 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-all select-none touch-manipulation">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <Radio className={`w-4 h-4 ${isPlaying ? 'text-[#ff4e00] animate-pulse' : 'text-white/40'}`} />
            <span className="font-sans text-[11px] tracking-[0.2em] font-bold text-[#ff4e00] uppercase truncate">
              GHAT RADIO
            </span>
            <span className="text-[10px] text-white/50 font-mono">
              ({currentTrackIndex + 1}/{totalTracks})
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                isPlaying
                  ? 'bg-[#ff4e00]/20 text-[#ff4e00] border border-[#ff4e00]/40'
                  : 'bg-white/5 text-white/50 border border-white/10'
              }`}
            >
              {playerStatusText}
            </span>

            <button
              onClick={onOpenPlaylist}
              title="प्लेलिस्ट देखें"
              aria-label="प्लेलिस्ट देखें"
              className="p-2 rounded-xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 text-white/80 sm:hover:text-[#ff4e00] active:scale-95 transition-all border border-white/10 min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer touch-manipulation select-none"
            >
              <ListMusic className="w-4 h-4" />
            </button>

            {onToggleMinimize && (
              <button
                onClick={onToggleMinimize}
                title="छोटा करें"
                aria-label="छोटा करें"
                className="p-2 rounded-xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 text-white/80 sm:hover:text-[#ff4e00] active:scale-95 transition-all border border-white/10 min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer touch-manipulation select-none"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Compact Vinyl & Track Details */}
        <div className="flex items-center gap-3 my-2">
          {/* Mini Vinyl Disk */}
          <button
            onClick={onPlayPause}
            className="relative flex-shrink-0 group focus:outline-none cursor-pointer active:scale-95 transition-transform touch-manipulation select-none"
            title={isPlaying ? 'पॉज करें' : 'प्ले करें'}
            aria-label={isPlaying ? 'पॉज करें' : 'प्ले करें'}
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-stone-950 via-stone-900 to-stone-950 border-2 border-stone-800 shadow-lg flex items-center justify-center relative overflow-hidden ${
                isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
              }`}
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-1.5 rounded-full border border-white/10" />
              <div className="absolute inset-3 rounded-full border border-white/5" />

              {/* Center Record Label */}
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#ff4e00] flex items-center justify-center border border-amber-300 shadow-inner">
                <Disc className="w-3 h-3 text-white" />
              </div>
            </div>

            {/* Hover Play/Pause Overlay */}
            <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 sm:group-hover:opacity-100 active:opacity-100 transition-opacity flex items-center justify-center">
              {isPlaying ? (
                <Pause className="w-5 h-5 text-white fill-white" />
              ) : (
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              )}
            </div>
          </button>

          {/* Song Details */}
          <div className="min-w-0 flex-1">
            <h4 className="font-devanagari text-xs sm:text-sm font-semibold text-[#f5f2ed] truncate leading-tight">
              {currentTrackTitle}
            </h4>
            <p className="font-devanagari text-[11px] text-[#ff4e00] truncate mt-0.5">
              {currentArtist}
            </p>

            {/* Animated Equalizer Visualizer Bars */}
            {isPlaying && (
              <div className="flex items-end gap-1 h-3 mt-1">
                <span className="w-0.5 bg-[#ff4e00] animate-[bounce_0.6s_infinite_ease-in-out]" style={{ height: '60%' }} />
                <span className="w-0.5 bg-[#ff4e00] animate-[bounce_0.8s_infinite_ease-in-out_0.2s]" style={{ height: '100%' }} />
                <span className="w-0.5 bg-[#ff4e00] animate-[bounce_0.5s_infinite_ease-in-out_0.1s]" style={{ height: '40%' }} />
                <span className="w-0.5 bg-[#ff4e00] animate-[bounce_0.7s_infinite_ease-in-out_0.3s]" style={{ height: '80%' }} />
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1 my-2">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={onSeek}
            aria-label="गीत प्रगति"
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#ff4e00] touch-manipulation select-none py-1"
          />
          <div className="flex items-center justify-between text-[10px] text-white/50 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            <button
              onClick={onPrevious}
              disabled={!isReady}
              title="पिछला गाना"
              aria-label="पिछला गाना"
              className="p-2.5 rounded-xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 active:scale-95 text-white sm:hover:text-[#ff4e00] transition-all border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer touch-manipulation select-none"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={onPlayPause}
              disabled={!isReady}
              title={isPlaying ? 'पॉज करें' : 'प्ले करें'}
              aria-label={isPlaying ? 'पॉज करें' : 'प्ले करें'}
              className="px-5 py-2.5 rounded-xl bg-[#ff4e00] sm:hover:bg-[#ff6a20] active:bg-[#ff6a20] active:scale-95 text-white font-bold flex items-center justify-center shadow-[0_0_15px_rgba(255,78,0,0.4)] transition-all min-h-[44px] cursor-pointer touch-manipulation select-none"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
            </button>

            <button
              onClick={onNext}
              disabled={!isReady}
              title="अगला गाना"
              aria-label="अगला गाना"
              className="p-2.5 rounded-xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 active:scale-95 text-white sm:hover:text-[#ff4e00] transition-all border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer touch-manipulation select-none"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onToggleMute}
            title={isMuted ? 'अनम्यूट' : 'म्यूट'}
            aria-label={isMuted ? 'अनम्यूट' : 'म्यूट'}
            className="p-2.5 rounded-xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 active:scale-95 text-white/80 sm:hover:text-[#ff4e00] transition-all border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer touch-manipulation select-none"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    );
  }

  // FULL STANDALONE GRAMOPHONE DECK UI
  return (
    <div className="glass-panel-warm rounded-3xl p-6 md:p-8 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl relative overflow-hidden max-w-2xl mx-auto my-8">
      {/* Brass / Copper Corner Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ff4e00]/20 via-amber-500/10 to-transparent pointer-events-none rounded-bl-full" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#ff4e00] font-bold font-sans">
            Ghat Gramophone & Audio Deck
          </div>
          <h3 className="font-yatra text-2xl md:text-3xl text-[#f5f2ed] mt-0.5">
            छठ घाट रेडियो (विंटेज डिस्क प्लेयर)
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-mono px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
              isPlaying
                ? 'bg-[#ff4e00]/20 text-[#ff4e00] border border-[#ff4e00]/40'
                : 'bg-white/5 text-white/60 border border-white/10'
            }`}
          >
            {playerStatusText}
          </span>

          <button
            onClick={onOpenPlaylist}
            type="button"
            className="px-3.5 py-1.5 rounded-full bg-white/5 sm:hover:bg-white/10 active:bg-white/15 text-white/90 font-sans text-xs uppercase tracking-wider font-semibold border border-white/10 flex items-center gap-2 cursor-pointer transition-all touch-manipulation select-none"
          >
            <ListMusic className="w-4 h-4 text-[#ff4e00]" />
            <span>प्लेलिस्ट ({totalTracks})</span>
          </button>
        </div>
      </div>

      {/* MAIN TURNTABLE DECK CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* TURNTABLE VINYL DISK AREA (Left side on desktop) */}
        <div className="md:col-span-6 flex flex-col items-center justify-center relative">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 p-3 rounded-full bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border-4 border-stone-800/80 shadow-[0_10px_35px_rgba(0,0,0,0.9)] flex items-center justify-center">
            {/* Spinning Vinyl Disc */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{
                rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
              }}
              onClick={onPlayPause}
              className="w-full h-full rounded-full bg-gradient-to-tr from-stone-950 via-stone-900 to-stone-950 border-2 border-stone-800 shadow-inner flex items-center justify-center relative overflow-hidden cursor-pointer group touch-manipulation select-none active:scale-95 transition-transform"
            >
              {/* Concentric Vinyl Grooves */}
              <div className="absolute inset-3 rounded-full border border-white/10" />
              <div className="absolute inset-6 rounded-full border border-white/5" />
              <div className="absolute inset-9 rounded-full border border-white/10" />
              <div className="absolute inset-12 rounded-full border border-white/5" />
              <div className="absolute inset-15 rounded-full border border-white/10" />

              {/* Record Center Sticker Label */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#ff4e00] to-[#b32700] border-2 border-amber-300 shadow-md flex flex-col items-center justify-center text-center p-1 relative z-10">
                <Disc className="w-5 h-5 text-amber-200 mb-0.5 animate-pulse" />
                <span className="font-yatra text-[10px] text-white leading-none truncate max-w-[60px]">
                  छठ
                </span>
                <span className="text-[8px] font-mono text-amber-200/80">33 RPM</span>
              </div>

              {/* Center Spindle Metal Pin */}
              <div className="w-2.5 h-2.5 rounded-full bg-amber-100 border border-stone-900 absolute z-20 shadow-md" />

              {/* Hover overlay indicator */}
              <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 sm:group-hover:opacity-100 active:opacity-100 transition-opacity flex items-center justify-center z-30">
                {isPlaying ? (
                  <Pause className="w-10 h-10 text-white fill-white drop-shadow-md" />
                ) : (
                  <Play className="w-10 h-10 text-white fill-white ml-1 drop-shadow-md" />
                )}
              </div>
            </motion.div>

            {/* MECHANICAL TONE ARM (Stylus Needle) */}
            <div
              className={`absolute -top-1 right-2 w-16 h-28 pointer-events-none transition-transform duration-700 ease-in-out origin-top-right ${
                isPlaying ? 'rotate-12' : '-rotate-12'
              }`}
            >
              {/* Pivot Base */}
              <div className="w-5 h-5 rounded-full bg-stone-700 border border-amber-400 shadow-md absolute right-0 top-0" />
              {/* Metallic Arm */}
              <div className="w-1 h-20 bg-gradient-to-b from-stone-400 to-amber-200 absolute right-2 top-2 rounded-full shadow-sm" />
              {/* Cartridge & Needle Head */}
              <div className="w-3.5 h-6 bg-stone-900 border border-amber-400 rounded-b-sm absolute right-1 top-20 shadow-md flex items-center justify-center">
                <div className="w-1 h-1 bg-amber-300 rounded-full animate-ping" />
              </div>
            </div>
          </div>
        </div>

        {/* SONG METADATA & SPEAKER EQUALIZER (Right side on desktop) */}
        <div className="md:col-span-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#ff4e00] font-bold mb-1">
              Currently Playing • {currentTrackIndex + 1}/{totalTracks}
            </div>
            <h4 className="font-devanagari text-lg md:text-xl font-bold text-[#f5f2ed] leading-snug">
              {currentTrackTitle}
            </h4>
            <p className="font-devanagari text-sm text-[#ff4e00] font-medium mt-1">
              {currentArtist}
            </p>
          </div>

          {/* VINTAGE SPEAKER EQUALIZER MESH */}
          <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff4e00] animate-pulse" />
              <span className="font-sans text-xs text-white/70 uppercase tracking-widest font-semibold">
                Sound Output
              </span>
            </div>

            {/* Equalizer Bars */}
            <div className="flex items-end gap-1.5 h-6">
              {[0.4, 0.9, 0.5, 0.8, 0.3, 0.7, 1.0, 0.6].map((heightFactor, i) => (
                <span
                  key={i}
                  className="w-1 bg-gradient-to-t from-[#ff4e00] to-[#ffd700] rounded-full transition-all duration-300"
                  style={{
                    height: isPlaying ? `${Math.max(20, heightFactor * 100)}%` : '20%',
                    animation: isPlaying
                      ? `bounce 0.6s infinite ease-in-out ${i * 0.1}s`
                      : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* PROGRESS SLIDER */}
          <div className="space-y-1.5">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={onSeek}
              aria-label="गीत प्रगति"
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#ff4e00] touch-manipulation select-none py-1"
            />
            <div className="flex items-center justify-between text-xs text-white/60 font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* MAIN CONTROLS ROW */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-3">
              <button
                onClick={onPrevious}
                disabled={!isReady}
                title="पिछला गाना"
                type="button"
                className="p-3 rounded-2xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 text-white sm:hover:text-[#ff4e00] transition-all border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-95 touch-manipulation select-none"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={onPlayPause}
                disabled={!isReady}
                type="button"
                className="px-6 py-3 rounded-2xl bg-[#ff4e00] sm:hover:bg-[#ff6a20] active:bg-[#ff6a20] text-white font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,78,0,0.5)] active:scale-95 transition-all min-h-[44px] cursor-pointer touch-manipulation select-none"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 fill-white" />
                    <span>पॉज करें</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                    <span>प्ले करें</span>
                  </>
                )}
              </button>

              <button
                onClick={onNext}
                disabled={!isReady}
                title="अगला गाना"
                type="button"
                className="p-3 rounded-2xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 text-white sm:hover:text-[#ff4e00] transition-all border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-95 touch-manipulation select-none"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={onToggleMute}
              title={isMuted ? 'अनम्यूट' : 'म्यूट'}
              type="button"
              className="p-3 rounded-2xl bg-white/5 sm:hover:bg-white/10 active:bg-white/20 text-white/80 sm:hover:text-[#ff4e00] transition-all border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-95 touch-manipulation select-none"
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
