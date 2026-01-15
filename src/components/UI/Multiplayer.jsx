import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Globe, Search, Gamepad2, Swords } from 'lucide-react';

const Multiplayer = ({ onBack }) => {
  const [searching, setSearching] = useState(false);
  const [found, setFound] = useState(false);

  const startSearch = () => {
    setSearching(true);
    setTimeout(() => {
        setFound(true);
        setSearching(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-12 relative">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h2 className="text-5xl font-black italic text-white flex items-center justify-center gap-4">
          <Globe className="w-10 h-10 text-secondary" />
          WAR ROOM
        </h2>
        <p className="text-white/40 font-bold uppercase tracking-[0.2em] mt-2">Test your speed against the world</p>
      </motion.div>

      <div className="glass-panel p-12 w-full text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary to-transparent" />
        
        <AnimatePresence mode="wait">
          {!searching && !found && (
            <motion.div
              key="landing"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex flex-col items-center gap-8">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                        <Users className="w-8 h-8 text-secondary mb-2 mx-auto" />
                        <div className="text-2xl font-bold text-white">1,248</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-widest">Active Pilots</div>
                    </div>
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                        <Gamepad2 className="w-8 h-8 text-primary mb-2 mx-auto" />
                        <div className="text-2xl font-bold text-white">42</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-widest">Current Duels</div>
                    </div>
                </div>
                
                <button 
                  onClick={startSearch}
                  className="group relative px-16 py-6 bg-secondary text-white font-black italic text-xl rounded-2xl overflow-hidden shadow-2xl hover:scale-105 active:scale-95 transition-all"
                >
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                  INITIATE DUEL
                </button>
              </div>
            </motion.div>
          )}

          {searching && (
            <motion.div
              key="searching"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="flex flex-col items-center py-8"
            >
              <motion.div 
                className="w-24 h-24 border-4 border-secondary/20 border-t-secondary rounded-full mb-8"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <h3 className="text-2xl font-bold text-white mb-2 italic">SCANNING ENCRYPTED FREQUENCIES...</h3>
              <p className="text-white/40 font-mono text-sm">Searching for worthy opponent in SECTOR 7G</p>
            </motion.div>
          )}

          {found && (
            <motion.div
              key="found"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center py-8"
            >
              <div className="flex items-center gap-12 mb-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center overflow-hidden">
                        <span className="text-4xl font-black italic text-primary">YOU</span>
                    </div>
                    <div className="text-white font-bold uppercase tracking-widest">Neural Pilot</div>
                </div>

                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                >
                    <Swords className="w-12 h-12 text-secondary" />
                </motion.div>

                <div className="flex flex-col items-center gap-4 text-error">
                    <div className="w-24 h-24 rounded-full bg-error/20 border-2 border-error flex items-center justify-center overflow-hidden">
                        <span className="text-4xl font-black italic text-error">XΩ</span>
                    </div>
                    <div className="text-error font-bold uppercase tracking-widest">Void_Terminator</div>
                </div>
              </div>

              <h3 className="text-3xl font-black italic text-white mb-8">OPPONENT LOCATED!</h3>
              
              <div className="p-4 bg-error/10 border border-error/20 rounded-xl text-error text-xs font-bold uppercase tracking-widest max-w-sm mb-8">
                CONNECTION STABILITY: 98% | LATENCY: 12MS
              </div>

              <button 
                onClick={() => setFound(false)}
                className="px-12 py-4 bg-white text-black font-black italic rounded-xl hover:bg-gray-200 transition-colors uppercase tracking-widest"
              >
                Enter Combat Area
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button 
        onClick={onBack}
        className="mt-12 px-12 py-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-white font-bold transition-all uppercase tracking-[0.2em] italic"
      >
        Abort Mission
      </button>
    </div>
  );
};

export default Multiplayer;
