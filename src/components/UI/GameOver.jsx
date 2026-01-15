import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Home, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const GameOver = ({ score, stats, maxCombo, rank, onRestart, onMenu }) => {
  React.useEffect(() => {
    if (stats.wpm > 40) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#f43f5e']
      });
    }
  }, [stats.wpm]);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-black/60 backdrop-blur-xl">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel p-12 max-w-xl w-full border-white/10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
        
        <h2 className="text-5xl font-black italic text-white mb-2 tracking-tight">MISSION ENDED</h2>
        <p className="text-white/40 font-bold uppercase tracking-[0.2em] mb-12">System Analysis Complete</p>

        <div className="grid grid-cols-2 gap-6 mb-12">
          <StatResult label="FINAL SCORE" value={score.toLocaleString()} highlight color="text-white" />
          <StatResult label="AVG SPEED" value={`${stats.wpm} WPM`} color="text-primary-light" />
          <StatResult label="ACCURACY" value={`${stats.accuracy}%`} color="text-secondary-light" />
          <StatResult label="CERTIFIED RANK" value={rank} color="text-accent" />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onRestart}
            className="btn-primary flex-1 group"
          >
            <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            REDEPLOY
          </button>
          <button 
            onClick={onMenu}
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex-1 flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            MAIN TERMINAL
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const StatResult = ({ label, value, highlight, color }) => (
  <div className="flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/5">
    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">{label}</span>
    <span className={`text-2xl font-black ${color} ${highlight ? 'text-3xl' : ''}`}>{value}</span>
  </div>
);

export default GameOver;
