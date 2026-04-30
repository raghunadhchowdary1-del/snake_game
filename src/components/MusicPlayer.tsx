/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Disc, Activity } from 'lucide-react';
import { SONGS } from '../constants';

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentSong = SONGS[currentSongIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    }
  }, [currentSongIndex, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', nextSong);
    };
  }, []);

  return (
    <div id="player-container" className="w-full max-w-sm p-4 bg-black border-2 border-magenta-glow shadow-[8px_8px_0_rgba(255,0,255,0.2)] relative overflow-hidden">
      <audio ref={audioRef} src={currentSong.url} />

      <div className="flex flex-col gap-4 relative z-10">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <Disc className={`w-4 h-4 text-magenta-glow ${isPlaying ? 'animate-spin' : ''}`} />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">DRIVE_A://MEDIA_STREAM</span>
            <Activity className="w-4 h-4 text-cyan-400" />
        </div>

        <div className="relative aspect-video overflow-hidden border border-white/10 group bg-white/5">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSong.id}
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 0.8, scale: 1 }}
              exit={{ opacity: 0 }}
              src={currentSong.cover}
              alt={currentSong.title}
              className="w-full h-full object-cover grayscale brightness-50"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-tighter mb-1 glitch-text" data-text={currentSong.title}>
                  {currentSong.title}
              </h3>
              <p className="text-[10px] text-white/60 font-mono uppercase tracking-widest">
                  {currentSong.artist}
              </p>
          </div>

          {/* Glitch Overlay */}
          <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-30 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,2px_100%]" />
        </div>

        <div className="space-y-4">
            <div className="relative h-2 bg-white/10 rounded-none overflow-hidden border border-white/20">
                <motion.div 
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    className="absolute top-0 left-0 h-full bg-magenta-glow shadow-[0_0_10px_rgba(255,0,255,1)]"
                />
            </div>

            <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={prevSong}
                  className="p-2 text-white/40 hover:text-cyan-400 transition-colors"
                >
                    <SkipBack className="w-5 h-5 fill-current" />
                </button>
                <button 
                    onClick={togglePlay}
                    className="w-12 h-12 flex items-center justify-center bg-cyan-400 text-black rounded-none hover:scale-105 transition-transform shadow-[4px_4px_0_rgba(255,255,255,1)]"
                >
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                </button>
                <button 
                  onClick={nextSong}
                  className="p-2 text-white/40 hover:text-cyan-400 transition-colors"
                >
                    <SkipForward className="w-5 h-5 fill-current" />
                </button>
            </div>
        </div>

        <div className="pt-2 flex justify-between">
            <div className="flex gap-1">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className={`w-1 h-3 ${isPlaying ? 'bg-magenta-glow/50' : 'bg-white/10'}`} />
                ))}
            </div>
            <span className="text-[8px] font-mono text-white/20 uppercase">Bitrate: 768Kbps</span>
        </div>
      </div>
    </div>
  );
}
