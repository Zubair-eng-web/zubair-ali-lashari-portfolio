import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState('Initializing quantum core...');

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 600); // Small buffer for exit transition
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    if (percent === 10) setStatusText('Configuring standard UI variables...');
    else if (percent === 30) setStatusText('Resolving modular components...');
    else if (percent === 55) setStatusText('Assembling glassmorphic backplates...');
    else if (percent === 75) setStatusText('Fetching Zubair\'s portfolio assets...');
    else if (percent === 90) setStatusText('Optimizing client remote workspace...');
    else if (percent === 100) setStatusText('Compilation success. Welcome!');
  }, [percent]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] overflow-hidden"
        id="app-loader"
      >
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>

        {/* Dynamic neon ambient background glowing bulbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="flex flex-col items-center max-w-sm px-6 text-center relative z-10">
          {/* Logo trace */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 p-[1px] shadow-[0_0_30px_rgba(6,182,212,0.15)]">
              <div className="w-full h-full bg-[#030712] rounded-[15px] flex items-center justify-center">
                <span className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                  ZL
                </span>
              </div>
            </div>
            {/* Soft decorative pulsing ring */}
            <div className="absolute -inset-2 rounded-3xl bg-cyan-500/10 blur-md animate-pulse"></div>
          </motion.div>

          {/* Typing Main Name */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-2xl font-semibold tracking-tight text-white mb-2 font-sans"
            id="loader-title"
          >
            ZUBAIR ALI LASHARI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4 }}
            className="text-xs tracking-widest text-[#9ca3af] uppercase mb-8 font-mono"
            id="loader-subtitle"
          >
            Creative Portfolio Core
          </motion.p>

          {/* Progress bar container */}
          <div className="w-64 h-[2px] bg-white/5 rounded-full overflow-hidden mb-3 relative" id="loader-progress-bg">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
              style={{ width: `${percent}%` }}
              id="loader-progress-filler"
            />
          </div>

          <div className="flex items-center justify-between w-64 text-[#9ca3af] font-mono text-[10px]">
            <span className="text-cyan-400 transition-all duration-300" id="loader-status">
              {statusText}
            </span>
            <span className="text-white font-medium">{percent}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
