/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-cyan-500/30 flex flex-col">
      {/* Background ambient glow */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/10 blur-[120px]" />
      </div>

      <header className="relative z-10 py-6 px-8 border-b border-gray-800/50 bg-gray-950/50 backdrop-blur-md flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center">
            <div className="w-4 h-4 bg-gray-950 rounded-sm" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            NEON<span className="font-light">SNAKE</span>
          </h1>
        </div>
        <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
          v1.0.0 // Online
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 max-w-7xl mx-auto w-full">
        <div className="flex-1 flex justify-center w-full lg:justify-end">
          <SnakeGame />
        </div>
        
        <div className="flex-1 flex flex-col gap-8 w-full lg:justify-start max-w-md">
          <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-6 backdrop-blur-sm">
            <h2 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              System Status
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Welcome to the neon grid. Navigate your snake to consume energy cores. Avoid the walls and your own tail.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded font-mono">WASD / Arrows to move</span>
              <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded font-mono">Space to pause</span>
            </div>
          </div>

          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
