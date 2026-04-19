"use client";

import { motion } from 'framer-motion';

interface VisualizerProps {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  maxVal: number;
}

export default function Visualizer({ array, comparing, swapping, sorted, maxVal }: VisualizerProps) {
  return (
    <div className="w-full h-full flex items-end justify-center gap-1 sm:gap-2 px-2 overflow-hidden h-64 sm:h-96">
      {array.map((value, idx) => {
        const heightPercent = maxVal === 0 ? 0 : (value / maxVal) * 100;
        let colorClass = 'bg-[#00f3ff]/60 border-[#00f3ff]'; // Default neon blue
        let glowClass = 'shadow-none';

        if (comparing.includes(idx)) {
          colorClass = 'bg-[#bc13fe] border-[#bc13fe]'; // Info / Comparing (Purple)
          glowClass = 'shadow-[0_0_10px_#bc13fe] z-10';
        } else if (swapping.includes(idx)) {
          colorClass = 'bg-[#ff0055] border-[#ff0055]'; // Swapping (Pink/Red)
          glowClass = 'shadow-[0_0_15px_#ff0055] z-20';
        } else if (sorted.includes(idx)) {
          colorClass = 'bg-[#00ff66] border-[#00ff66]'; // Sorted (Green)
          glowClass = 'shadow-[0_0_10px_#00ff66]';
        }

        return (
          <motion.div
            key={idx} // If we used an ID it's better for swapping, but standard framer-motion array reorder needs layoutId. For bars that just change height, idx is fine. So bars don't "move", their heights change.
            className={`w-full max-w-[40px] rounded-t-md border-t-2 opacity-90 transition-colors duration-150 ${colorClass} ${glowClass}`}
            style={{ height: `${Math.max(5, heightPercent)}%` }}
            initial={{ height: 0 }}
            animate={{ height: `${Math.max(5, heightPercent)}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <div className="text-[10px] sm:text-xs text-center text-white/70 w-full rotate-[-90deg] mt-4 hidden sm:block">
              {value}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
