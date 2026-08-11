import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music } from 'lucide-react';
import { FALLBACK_PLAYLIST, YOUTUBE_PLAYLIST_ID } from '../data/chhathData';
import { VinylRecordDeck } from './VinylRecordDeck';

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        config: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, unknown>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
            onError?: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  stopVideo(): void;
  nextVideo(): void;
  previousVideo(): void;
  playVideoAt(index: number): void;
  seekTo(seconds: number, allowSeekAhead?: boolean): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(volume: number): void;
  getVolume(): number;
  getCurrentTime(): number;
  getDuration(): number;
  getVideoData(): { video_id?: string; title?: string; author?: string };
  getPlaylistIndex(): number;
  getPlaylist(): string[];
  destroy(): void;
}

interface GhatRadioPlayerProps {
  onPlayStateChange?: (isPlaying: boolean) => void;
  showFullSectionDeck?: boolean;
}

export function GhatRadioPlayer({ onPlayStateChange, showFullSectionDeck = true }: GhatRadioPlayerProps) {
  const playerRef = useRef<YTPlayer | null>(null);
  const iframeContainerRef = useRef<HTMLDivElement>(null);

  const [isReady, setIsReady] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [currentTrackTitle, setCurrentTrackTitle] = useState<string>('केलावा के पात पर उगलें सुरुज देव');
  const [currentArtist, setCurrentArtist] = useState<string>('शारदा सिन्हा');
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [totalTracks, setTotalTracks] = useState<number>(FALLBACK_PLAYLIST.length);
  const [playerStatusText, setPlayerStatusText] = useState<string>('RADIO READY');
  const [isError, setIsError] = useState<boolean>(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState<boolean>(false);
  const [isMainSectionInView, setIsMainSectionInView] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);

  // IntersectionObserver to auto-hide floating bar when full deck section is on screen
  useEffect(() => {
    const el = document.getElementById('ghat-radio-section');
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMainSectionInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showFullSectionDeck]);

  // Interval timer for current time / duration updates
  const updateTimerRef = useRef<number | null>(null);

  const updateTrackInfo = useCallback(() => {
    if (!playerRef.current) return;
    try {
      const data = playerRef.current.getVideoData();
      if (data && data.title && data.title.trim().length > 0) {
        setCurrentTrackTitle(data.title);
        if (data.author) setCurrentArtist(data.author);
      } else {
        // Fallback from playlist array
        const idx = playerRef.current.getPlaylistIndex() ?? 0;
        const fallback = FALLBACK_PLAYLIST[idx % FALLBACK_PLAYLIST.length];
        if (fallback) {
          setCurrentTrackTitle(fallback.title);
          setCurrentArtist(fallback.artist);
        }
      }

      const idx = playerRef.current.getPlaylistIndex();
      if (typeof idx === 'number' && idx >= 0) {
        setCurrentTrackIndex(idx);
      }

      const playlist = playerRef.current.getPlaylist();
      if (playlist && playlist.length > 0) {
        setTotalTracks(playlist.length);
      }
    } catch {
      // Silently catch YouTube iframe access restrictions
    }
  }, []);

  const startProgressLoop = useCallback(() => {
    if (updateTimerRef.current) clearInterval(updateTimerRef.current);
    updateTimerRef.current = window.setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
        try {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          setCurrentTime(cur);
          if (dur > 0) setDuration(dur);
          updateTrackInfo();
        } catch {
          // ignore
        }
      }
    }, 500);
  }, [updateTrackInfo]);

  const stopProgressLoop = useCallback(() => {
    if (updateTimerRef.current) {
      clearInterval(updateTimerRef.current);
      updateTimerRef.current = null;
    }
  }, []);

  // Initialize YouTube Player
  useEffect(() => {
    let checkInterval: number | null = null;

    const initPlayer = () => {
      if (!window.YT || !window.YT.Player) return;

      if (playerRef.current) return; // already initialized

      playerRef.current = new window.YT.Player('yt-player-element', {
        height: '0',
        width: '0',
        playerVars: {
          listType: 'playlist',
          list: YOUTUBE_PLAYLIST_ID,
          autoplay: 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            setIsReady(true);
            setPlayerStatusText('RADIO READY');
            try {
              event.target.setVolume(85);
            } catch {
              // ignore
            }
            updateTrackInfo();
          },
          onStateChange: (event) => {
            const state = event.data;
            if (window.YT) {
              if (state === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true);
                setIsError(false);
                setPlayerStatusText('● LIVE FROM GHAT');
                startProgressLoop();
                if (onPlayStateChange) onPlayStateChange(true);
              } else if (state === window.YT.PlayerState.PAUSED) {
                setIsPlaying(false);
                setPlayerStatusText('○ GHAT RADIO PAUSED');
                stopProgressLoop();
                if (onPlayStateChange) onPlayStateChange(false);
              } else if (state === window.YT.PlayerState.BUFFERING) {
                setPlayerStatusText('○ CONNECTING TO GHAT RADIO');
              } else if (state === window.YT.PlayerState.ENDED) {
                if (playerRef.current) {
                  playerRef.current.nextVideo();
                }
              }
            }
          },
          onError: () => {
            setIsError(true);
            setPlayerStatusText('○ SONG UNPLAYABLE');
            setTimeout(() => {
              if (playerRef.current) {
                playerRef.current.nextVideo();
              }
            }, 1800);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      checkInterval = window.setInterval(() => {
        if (window.YT && window.YT.Player) {
          initPlayer();
          if (checkInterval) clearInterval(checkInterval);
        }
      }, 300);
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
      stopProgressLoop();
    };
  }, [onPlayStateChange, startProgressLoop, stopProgressLoop, updateTrackInfo]);

  // Handlers for player actions
  const handlePlayPause = () => {
    if (!playerRef.current) return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const handleNext = () => {
    if (!playerRef.current) return;
    playerRef.current.nextVideo();
    setTimeout(updateTrackInfo, 600);
  };

  const handlePrevious = () => {
    if (!playerRef.current) return;
    playerRef.current.previousVideo();
    setTimeout(updateTrackInfo, 600);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (playerRef.current) {
      playerRef.current.seekTo(newTime, true);
    }
  };

  const handleToggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleSelectTrack = (index: number) => {
    if (!playerRef.current) return;
    playerRef.current.playVideoAt(index);
    setShowPlaylistModal(false);
  };

  return (
    <>
      {/* Hidden YouTube Iframe Container */}
      <div className="hidden pointer-events-none aria-hidden" ref={iframeContainerRef}>
        <div id="yt-player-element" />
      </div>

      {/* Main Section Full Vinyl Record Gramophone Deck */}
      {showFullSectionDeck && (
        <section id="ghat-radio-section" className="w-full px-4 my-12">
          <VinylRecordDeck
            isPlaying={isPlaying}
            isReady={isReady}
            currentTrackTitle={currentTrackTitle}
            currentArtist={currentArtist}
            currentTrackIndex={currentTrackIndex}
            totalTracks={totalTracks}
            currentTime={currentTime}
            duration={duration}
            isMuted={isMuted}
            playerStatusText={playerStatusText}
            onPlayPause={handlePlayPause}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onSeek={handleSeek}
            onToggleMute={handleToggleMute}
            onOpenPlaylist={() => setShowPlaylistModal(true)}
            compact={false}
          />
        </section>
      )}

      {/* Floating Ghat Radio Bar (Desktop bottom-right / Mobile fixed bottom) - Auto-hides when main deck section is in view */}
      <AnimatePresence>
        {!isMainSectionInView && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm z-40"
          >
            <VinylRecordDeck
              isPlaying={isPlaying}
              isReady={isReady}
              currentTrackTitle={currentTrackTitle}
              currentArtist={currentArtist}
              currentTrackIndex={currentTrackIndex}
              totalTracks={totalTracks}
              currentTime={currentTime}
              duration={duration}
              isMuted={isMuted}
              playerStatusText={playerStatusText}
              onPlayPause={handlePlayPause}
              onNext={handleNext}
              onPrevious={handlePrevious}
              onSeek={handleSeek}
              onToggleMute={handleToggleMute}
              onOpenPlaylist={() => setShowPlaylistModal(true)}
              compact={true}
              isMinimized={isMinimized}
              onToggleMinimize={() => setIsMinimized(!isMinimized)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playlist Selector Modal */}
      <AnimatePresence>
        {showPlaylistModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setShowPlaylistModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-warm max-w-lg w-full rounded-2xl p-5 border border-white/10 shadow-2xl overflow-hidden max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2">
                  <Music className="w-5 h-5 text-[#ff4e00]" />
                  <h3 className="font-yatra text-xl text-[#f5f2ed]">छठ गीत प्लेलिस्ट</h3>
                </div>
                <button
                  onClick={() => setShowPlaylistModal(false)}
                  className="text-sm font-devanagari text-white/60 hover:text-white px-3 py-1 rounded-full bg-white/10 cursor-pointer"
                >
                  बंद करें ✕
                </button>
              </div>

              <div className="text-xs font-mono text-[#ff4e00] mb-3 bg-white/5 p-2.5 rounded-xl border border-white/10 flex items-center justify-between">
                <span>● YOUTUBE PLAYLIST</span>
                <span className="text-white/70">{YOUTUBE_PLAYLIST_ID}</span>
              </div>

              <div className="overflow-y-auto space-y-2 flex-1 pr-1">
                {FALLBACK_PLAYLIST.map((track, idx) => {
                  const isSelected = currentTrackIndex === idx;
                  return (
                    <button
                      key={track.id}
                      onClick={() => handleSelectTrack(idx)}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between border cursor-pointer ${
                        isSelected
                          ? 'bg-[#ff4e00]/20 border-[#ff4e00] text-[#f5f2ed]'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`font-mono text-xs w-5 text-center ${isSelected ? 'text-[#ff4e00] font-bold' : 'text-white/40'}`}>
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="font-devanagari text-sm font-medium truncate">
                            {track.title}
                          </p>
                          <p className="text-xs text-[#ff4e00] font-devanagari">
                            {track.artist}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-2">
                        {isSelected && isPlaying && (
                          <span className="flex items-center gap-1 text-[#ff4e00]">
                            <span className="w-1 h-3 bg-[#ff4e00] animate-bounce" />
                            <span className="w-1 h-4 bg-[#ff4e00] animate-bounce [animation-delay:0.2s]" />
                            <span className="w-1 h-2 bg-[#ff4e00] animate-bounce [animation-delay:0.4s]" />
                          </span>
                        )}
                        <span className="text-xs font-mono text-white/40">
                          {track.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
