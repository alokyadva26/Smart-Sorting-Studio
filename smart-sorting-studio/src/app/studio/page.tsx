"use client";

import { motion } from 'framer-motion';
import { Sparkles, BarChart2 } from 'lucide-react';
import SortingWorkspace from '@/components/SortingWorkspace';

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      <header className="w-full max-w-7xl flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-neon-blue/20 p-2 rounded-xl text-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.3)]">
            <BarChart2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-[#bc13fe] to-[#00ff66]">
            Smart Sorting Studio
          </h1>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full text-sm font-medium border border-neon-blue/30 text-neon-blue"
        >
          <Sparkles className="w-4 h-4" />
          <span>Premium Edition</span>
        </motion.div>
      </header>

      <SortingWorkspace />
    </main>
  );
}
