"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import AuthCard from "./AuthCard";
import BackgroundEffects from "./BackgroundEffects";

export default function LoginLayout() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth mouse follower for spotlight and parallax
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // We map the mouse position to a range between -0.5 and 0.5 relative to the screen center
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0b0f19] text-white selection:bg-neon-blue/30 overflow-hidden flex items-center justify-center">
      {/* Background layer composed of Grid, Gradient Mesh, and light follow */}
      <BackgroundEffects mouseX={smoothMouseX} mouseY={smoothMouseY} />
      
      {/* Core Interactive Card */}
      <AuthCard mouseX={smoothMouseX} mouseY={smoothMouseY} />
      
    </div>
  );
}
