"use client";

import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

interface AuthCardProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export default function AuthCard({ mouseX, mouseY }: AuthCardProps) {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailText, setEmailText] = useState("");
  
  // 3D Tilt mapping (invert the mapping to tilt towards the mouse)
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  // Handle fake submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Fake Auth Delay
    setTimeout(() => {
      setIsLoading(false);
      router.push("/studio");
    }, 1500);
  };

  return (
    <motion.div 
      className="relative z-20 w-full max-w-md perspective-1000"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="w-full glass-panel rounded-3xl p-8 shadow-2xl relative overflow-hidden bg-black/40 backdrop-blur-2xl border border-white/10"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        // Add a subtle entrance bounce
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
      >
        {/* Card inner animated glare effect */}
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none opacity-30"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)",
            x: useTransform(mouseX, [-0.5, 0.5], ["-20%", "20%"]),
            y: useTransform(mouseY, [-0.5, 0.5], ["-20%", "20%"]),
          }}
        />

        <div className="relative z-10 flex flex-col items-center">
          
          <motion.div 
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple p-[2px] mb-6 shadow-[0_0_20px_rgba(188,19,254,0.4)]"
            whileHover={{ scale: 1.05 }}
            style={{ translateZ: 50 }} // Floating out of the card
          >
            <div className="w-full h-full bg-[#0b0f19] rounded-xl flex items-center justify-center">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">S</span>
            </div>
          </motion.div>

          <motion.h1 
            style={{ translateZ: 40 }}
            className="text-3xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 text-center"
          >
            {isLogin ? "Welcome Back" : "Create Account"}
          </motion.h1>
          <motion.p 
            style={{ translateZ: 30 }}
            className="text-gray-400 text-sm mb-8 text-center"
          >
            Enter the Smart Sorting Studio
          </motion.p>

          <form className="w-full space-y-4" onSubmit={handleSubmit}>
            {/* EMAIL WRAPPER */}
            <motion.div style={{ translateZ: 20 }} className="relative group">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-neon-blue transition-colors" />
              <input 
                type="email" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all placeholder:text-gray-500"
                placeholder="cyber@punk.com"
                value={emailText}
                onChange={(e) => setEmailText(e.target.value)}
              />
              <div className="absolute inset-0 -z-10 rounded-xl bg-neon-blue/0 group-hover:bg-neon-blue/5 transition-colors" />
            </motion.div>

            {/* PASSWORD WRAPPER */}
            <motion.div style={{ translateZ: 20 }} className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-neon-purple transition-colors" />
              <input 
                type={showPassword ? "text" : "password"} 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all placeholder:text-gray-500"
                placeholder="••••••••"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                tabIndex={-1}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={showPassword ? "eye" : "eye-off"}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </motion.div>

            {!isLogin && (
               <motion.div 
                 initial={{ opacity: 0, height: 0 }}
                 animate={{ opacity: 1, height: 'auto' }}
                 className="relative group overflow-hidden"
                 style={{ translateZ: 20 }}
               >
                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-neon-green transition-colors" />
                 <input 
                   type={showPassword ? "text" : "password"} 
                   required
                   className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all placeholder:text-gray-500 mt-0"
                   placeholder="Confirm Password"
                 />
               </motion.div>
            )}

            <motion.button
              style={{ translateZ: 30 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wider relative overflow-hidden group mt-6"
              type="submit"
              disabled={isLoading}
            >
              {/* Button shine effect */}
              <div className="absolute inset-0 -translate-x-full bg-white/20 group-hover:animate-[shimmer_1.5s_infinite] skew-x-12" />
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" /> Authenticating
                </div>
              ) : (
                isLogin ? "INITIALIZE" : "REGISTER"
              )}
            </motion.button>

            <motion.div 
              style={{ translateZ: 20 }} 
              className="flex items-center gap-4 my-6 opacity-60"
            >
              <div className="flex-1 h-[1px] bg-white/20" />
              <span className="text-xs font-semibold tracking-widest text-gray-300">OR</span>
              <div className="flex-1 h-[1px] bg-white/20" />
            </motion.div>

            <motion.button
              style={{ translateZ: 20 }}
              disabled={isLoading}
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </motion.button>
          </form>

          <motion.div style={{ translateZ: 10 }} className="mt-8 text-sm text-gray-400">
            {isLogin ? "Don't have an access code?" : "Already configured?"}
            <button 
              type="button"
              className="ml-2 text-neon-blue hover:text-neon-purple hover:underline transition-colors font-medium"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
