import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Target, Award, Hash, Shield, Home } from 'lucide-react';
import { soundManager } from '../../utils/SoundManager';

const HUD = ({ score, combo, stats, health, rank, difficulty, mode, onHome }) => {
  return (
    <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none z-50">
      {/* Left side: Stats */}
      <div className="flex flex-col gap-4 pointer-events-auto">
        <div className="flex gap-4">
          <StatBox 
            icon={<Zap className="w-4 h-4 text-warning" />} 
            label="WPM" 
            value={stats.wpm} 
            color="text-warning"
          />
          <StatBox 
            icon={<Target className="w-4 h-4 text-primary" />} 
            label="Accuracy" 
            value={`${stats.accuracy}%`} 
            color="text-primary"
          />
          <StatBox 
            icon={<Award className="w-4 h-4 text-secondary" />} 
            label="Rank" 
            value={rank} 
            color="text-secondary"
          />
          {mode === 'PRACTICE' && (
            <StatBox 
              icon={<Shield className="w-4 h-4 text-emerald-400" />} 
              label="Difficulty" 
              value={difficulty} 
              color="text-emerald-400"
            />
          )}
        </div>
        
        {/* Health Bar */}
        <div className="w-64 h-2 bg-white/5 rounded-full overflow-hidden border border-white/10 glass-panel">
          <motion.div 
            className={`h-full bg-gradient-to-r ${health > 30 ? 'from-success to-emerald-400' : 'from-error to-rose-400'}`}
            initial={{ width: "100%" }}
            animate={{ width: `${health}%` }}
            transition={{ type: "spring", stiffness: 100 }}
          />
        </div>
        <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest px-1">
          Hull Integrity: {health}%
        </div>
      </div>

      {/* Center: Combo */}
      <div className="flex flex-col items-center">
        <AnimatePresence mode="wait">
          {combo > 1 && (
            <motion.div
              key={combo}
              initial={{ scale: 0.5, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-br from-primary via-secondary to-accent drop-shadow-lg">
                x{combo} COMBO
              </div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
                Dominating
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right side: Score & Home */}
      <div className="flex flex-col items-end gap-4 pointer-events-auto">
        <button 
          onClick={() => {
            soundManager.playKeySound('large');
            onHome();
          }}
          className="glass-panel p-3 border-white/10 hover:bg-white/10 transition-colors group"
        >
          <Home className="w-5 h-5 text-white/60 group-hover:text-white group-hover:scale-110 transition-all" />
        </button>

        <div className="flex items-center gap-2 glass-panel px-4 py-2 border-white/10">
          <Hash className="w-4 h-4 text-accent" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-none">Score</span>
            <span className="text-2xl font-mono font-bold leading-none">{Math.round(score).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ icon, label, value, color }) => (
  <div className="glass-panel px-4 py-2 flex items-center gap-3 border-white/10 min-w-[120px]">
    <div className={`p-2 rounded-lg bg-white/5`}>
      {icon}
    </div>
    <div className="flex flex-col">
      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-none">{label}</span>
      <span className={`text-xl font-bold leading-none mt-1 ${color}`}>{value}</span>
    </div>
  </div>
);

export default HUD;
