"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface BackgroundEffectsProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export default function BackgroundEffects({ mouseX, mouseY }: BackgroundEffectsProps) {
  // Parallax mappings
  const gridX = useTransform(mouseX, [-0.5, 0.5], ["-3%", "3%"]);
  const gridY = useTransform(mouseY, [-0.5, 0.5], ["-3%", "3%"]);
  
  const lightX = useTransform(mouseX, [-0.5, 0.5], ["10%", "90%"]);
  const lightY = useTransform(mouseY, [-0.5, 0.5], ["10%", "90%"]);

  const [particles, setParticles] = useState<{ x: number, y: number, r: number, key: number }[]>([]);

  useEffect(() => {
    // Generate static random particles
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 3 + 1,
      key: i,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      
      {/* Dynamic Cursor Spotlight Layer combining CSS Mask + Gradient */}
      <motion.div 
        className="absolute inset-0 z-10 opacity-60 mix-blend-screen"
        style={{
          background: "radial-gradient(circle 800px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0, 243, 255, 0.15), transparent 60%)",
        }}
        // Framer motion style injection hack for CSS variables
        initial={{ "--mouse-x": "50%", "--mouse-y": "50%" } as any}
        animate={{ "--mouse-x": lightX as any, "--mouse-y": lightY as any } as any}
      />

      <motion.div 
        className="absolute inset-0 z-10 opacity-40 mix-blend-screen"
        style={{
          background: "radial-gradient(circle 600px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(188, 19, 254, 0.15), transparent 60%)",
        }}
        initial={{ "--mouse-x": "50%", "--mouse-y": "50%" } as any}
        animate={{ "--mouse-x": useTransform(mouseX, [-0.5,0.5], ["90%", "10%"]) as any, "--mouse-y": useTransform(mouseY, [-0.5,0.5], ["90%", "10%"]) as any } as any}
      />

      {/* Cyberpunk Grid Floor */}
      <motion.div 
        className="absolute w-[200vw] h-[200vh] -top-[50%] -left-[50%] z-0"
        style={{ 
          x: gridX, 
          y: gridY,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          perspective: '1000px',
          transformStyle: "preserve-3d",
          rotateX: "60deg" // Fake 3D grid
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-[#0b0f19] z-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-transparent to-[#0b0f19] z-0" />

      {/* Floating Particles Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-50"
        style={{
          x: useTransform(mouseX, [-0.5, 0.5], ["-5%", "5%"]),
          y: useTransform(mouseY, [-0.5, 0.5], ["-5%", "5%"]),
        }}
      >
        {particles.map((p) => (
          <motion.div
            key={p.key}
            className="absolute rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.r,
              height: p.r,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Geometric Glass Shapes */}
      <motion.div 
        className="absolute top-[20%] left-[10%] w-32 h-32 rounded-3xl glass-panel border border-neon-blue/20 bg-neon-blue/5"
        style={{
          rotate: useTransform(mouseX, [-0.5, 0.5], [-20, 20]),
          x: useTransform(mouseX, [-0.5, 0.5], [50, -50]),
          y: useTransform(mouseY, [-0.5, 0.5], [50, -50]),
        }}
        animate={{ filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      
      <motion.div 
        className="absolute bottom-[20%] right-[10%] w-48 h-48 rounded-full glass-panel border border-neon-purple/20 bg-neon-purple/5"
        style={{
          x: useTransform(mouseX, [-0.5, 0.5], [-80, 80]),
          y: useTransform(mouseY, [-0.5, 0.5], [-80, 80]),
        }}
        animate={{ filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
    </div>
  );
}
