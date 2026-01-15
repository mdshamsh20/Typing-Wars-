import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashScreen = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage(1), 1000); // Show logo
    const timer2 = setTimeout(() => setStage(2), 2500); // Fade out
    const timer3 = setTimeout(() => onComplete(), 3500); // Complete

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-[#0a0a0c] flex flex-col items-center justify-center p-8 overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 2 ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent"
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <div className="matrix-bg opacity-10" />
      </div>

      <AnimatePresence mode="wait">
        {stage === 1 && (
          <motion.div
            key="logo"
            className="relative flex flex-col items-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            <div className="relative w-48 h-48 mb-8">
              <motion.div 
                className="absolute inset-0 rounded-3xl bg-primary/20 blur-3xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <img 
                src="/typing_wars_logo.png" 
                alt="Typing Wars" 
                className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_30px_rgba(99,102,241,0.5)]"
              />
            </div>

            <motion.div
              className="flex flex-col items-center gap-2"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h1 className="text-4xl font-black italic tracking-tighter text-white">
                ANTIGRAVITY <span className="text-primary italic">SYSTEMS</span>
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full shadow-[0_0_10px_rgba(99,102,241,1)]" />
              <p className="text-white/20 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">
                Initializing Neural Uplink...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-12 left-0 w-full px-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === 1 ? 1 : 0 }}
      >
        <div className="flex justify-between items-end mb-2">
          <div className="text-[10px] font-mono text-primary/40 leading-none">
            {stage === 1 ? "BOOTING SECURE_KERNEL.DLL..." : "READY"}
          </div>
          <div className="text-[10px] font-mono text-primary/40 leading-none uppercase">
            System V4.2.0
          </div>
        </div>
        <div className="h-[2px] w-full bg-white/5 overflow-hidden rounded-full">
          <motion.div 
            className="h-full bg-primary shadow-[0_0_10px_rgba(99,102,241,1)]"
            initial={{ width: "0%" }}
            animate={{ width: stage >= 1 ? "100%" : "0%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;
