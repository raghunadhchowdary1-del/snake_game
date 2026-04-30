/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Database, Activity, Cpu } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [bootSequence, setBootSequence] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBootSequence(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (bootSequence) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center font-mono text-cyan-400 p-10">
        <div className="w-full max-w-xl">
            <p className="mb-1 text-xs">SYS_INIT :: SECTOR_7_LOADED</p>
            <p className="mb-1 text-xs">DRV_CHECK :: CRT_RENDERER_ACTIVE</p>
            <p className="mb-1 text-xs">MEMORY_ALLOC :: 0x7FF001A... OK</p>
            <p className="mb-4 text-xs animate-pulse underline">CONNECTING TO RHYTHM_CORE...</p>
            <div className="w-full h-1 bg-white/10 relative overflow-hidden">
                <motion.div 
                    initial={{ left: '-100%' }}
                    animate={{ left: '100%' }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 w-1/3 bg-cyan-400"
                />
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative font-sans selection:bg-magenta-glow/30 selection:text-white">
      {/* Background Grid & Noise */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* HUD Header */}
      <header className="relative z-20 border-b-2 border-magenta-glow flex flex-col md:flex-row justify-between items-stretch bg-black">
        <div className="p-4 md:p-6 border-r-0 md:border-r-2 border-magenta-glow bg-magenta-glow text-black flex items-center gap-4">
          <Database className="w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-tighter leading-none glitch-text" data-text="NEON_RHYTHM">
                NEON_RHYTHM
            </h1>
            <p className="text-[10px] uppercase font-mono tracking-widest mt-1 opacity-70">Sub-Unit: 0x99_ARCADE</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col md:flex-row">
            <div className="flex-1 flex items-center px-6 py-4 border-b-2 md:border-b-0 md:border-r-2 border-white/10">
                <Terminal className="w-4 h-4 text-cyan-400 mr-2" />
                <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] truncate">
                    CMD://EXECUTE_MODULE_SNAKE_V4.2_AUTH_OK
                </span>
            </div>
            <div className="flex items-center px-8 py-4 gap-6 bg-cyan-400 text-black font-bold italic">
                <Activity className="w-5 h-5 animate-bounce" />
                <div className="leading-none">
                    <p className="text-[8px] uppercase tracking-widest mb-0.5">Linkage_Status</p>
                    <p className="text-xs uppercase tracking-tighter">Synchronized</p>
                </div>
            </div>
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-80px)]">
        {/* Left Control Panel */}
        <aside className="lg:col-span-3 border-r-2 border-white/10 flex flex-col">
            <div className="p-6 space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-magenta-glow">
                        <Cpu className="w-4 h-4" />
                        <h2 className="text-xs uppercase tracking-widest font-bold">Terminal_State</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="p-3 bg-white/5 border border-white/10 text-center">
                            <p className="text-[8px] text-white/40 uppercase mb-1">C0RE_LOAD</p>
                            <p className="font-mono text-cyan-400">92%</p>
                        </div>
                        <div className="p-3 bg-white/5 border border-white/10 text-center">
                            <p className="text-[8px] text-white/40 uppercase mb-1">TEMP</p>
                            <p className="font-mono text-magenta-glow">142°F</p>
                        </div>
                    </div>
                </div>

                <div className="p-4 border-2 border-dashed border-cyan-400/30 bg-cyan-400/5">
                    <p className="text-[10px] uppercase tracking-widest text-cyan-400 mb-4 flex items-center justify-between">
                        Points_Accrued
                        <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                    </p>
                    <div className="text-4xl font-bold tracking-tighter text-white font-mono">
                        {score.toLocaleString().padStart(6, '0')}
                    </div>
                </div>

                <div className="space-y-4">
                     <p className="text-[10px] uppercase font-mono text-white/20 leading-relaxed italic">
                        // WARNING: DO NOT DISCONNECT POWER DURING RHYTHM SEQUENCE. 
                        // DATA CORRUPTION MAY OCCUR.
                        // FIRMWARE_ID: AIS_7F04
                     </p>
                </div>
            </div>
            
            <div className="mt-auto p-6 border-t-2 border-white/10">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/20 mb-4 font-mono">Input_Sensors</p>
                <div className="flex flex-wrap gap-2">
                    {['X-AXIS', 'Y-AXIS', 'SYNC-L', 'TRIG-A'].map(tag => (
                        <span key={tag} className="px-2 py-1 border border-white/10 text-[8px] text-white/40 hover:border-magenta-glow hover:text-magenta-glow transition-colors">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </aside>

        {/* Center Game Chamber */}
        <section className="lg:col-span-6 border-r-2 border-white/10 bg-[rgba(255,255,255,0.02)] p-12 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 left-4 font-mono text-[8px] text-white/20">GRID_REF: [20:20]</div>
            <div className="absolute top-4 right-4 font-mono text-[8px] text-white/20">RENDER_MODE: RAW_VECTOR</div>
            
            <div className="mb-10 text-center relative">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight italic leading-none mb-2">
                    <span className="text-magenta-glow drop-shadow-[0_0_10px_rgba(255,0,255,0.5)] glitch-text" data-text="CIRCUIT">CIRCUIT</span>
                    <br />
                    <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(0,242,255,0.5)]">STRIKER</span>
                </h2>
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent my-4" />
            </div>

            <SnakeGame onScoreChange={setScore} />

            <div className="mt-12 w-full max-w-md p-4 border border-white/10 bg-white/5 font-mono text-[9px] text-white/40 flex justify-between uppercase">
                <span>SECTOR: NEON_CITY_HUB</span>
                <span className="animate-pulse">STABILITY: EXCELLENT</span>
            </div>
        </section>

        {/* Right Audio Controller */}
        <aside className="lg:col-span-3 flex flex-col items-center justify-start p-8 bg-black">
            <div className="w-full mb-8 flex items-center justify-between">
                <div className="h-px flex-1 bg-white/10" />
                <span className="px-4 text-[10px] uppercase font-mono tracking-widest text-white/40">Audio_Core</span>
                <div className="h-px flex-1 bg-white/10" />
            </div>
            
            <MusicPlayer />
            
            <div className="mt-12 w-full space-y-6">
                <div className="p-4 border border-white/10 space-y-3">
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Engine_Log</p>
                    <div className="space-y-1 font-mono text-[9px] text-cyan-400/60">
                        <p className="">{'>'} SAMPLING_RATE: 48KHZ</p>
                        <p className="">{'>'} BUFFER_SYNC: OK</p>
                        <p className="animate-pulse text-magenta-glow">{'>'} AUDIO_STRETCHING_ACTIVE</p>
                    </div>
                </div>
            </div>
        </aside>
      </main>

      {/* Industrial Footer */}
      <footer className="relative z-20 border-t-2 border-magenta-glow p-4 bg-black flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
            Protocol: 7F04-XK-99 // [C] 2026 DEEPMIND_OS
        </div>
        <div className="flex gap-6 uppercase text-[9px] font-bold tracking-widest italic text-magenta-glow">
            <span className="cursor-crosshair border-b border-transparent hover:border-magenta-glow">Disconnect</span>
            <span className="cursor-crosshair border-b border-transparent hover:border-magenta-glow">Emergency_Reset</span>
        </div>
      </footer>
    </div>
  );
}
