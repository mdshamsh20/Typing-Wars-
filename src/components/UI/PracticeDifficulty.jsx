import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Target, Flame, ArrowLeft } from 'lucide-react';

const PracticeDifficulty = ({ onSelect, onBack }) => {
  const difficulties = [
    {
      id: 'EASY',
      name: 'EASY',
      desc: 'Slow-paced training for recruits',
      icon: <Target className="w-8 h-8 text-emerald-400" />,
      color: 'border-emerald-500/30 hover:border-emerald-500/60 bg-emerald-500/5',
      accent: 'bg-emerald-500',
      specs: 'Spawn Rate: 10.0s'
    },
    {
      id: 'MEDIUM',
      name: 'MEDIUM',
      desc: 'Standard neural baseline test',
      icon: <Zap className="w-8 h-8 text-primary" />,
      color: 'border-primary/30 hover:border-primary/60 bg-primary/5',
      accent: 'bg-primary',
      specs: 'Spawn Rate: 2.5s'
    },
    {
      id: 'HARD',
      name: 'HARD',
      desc: 'High-velocity combat stress simulation',
      icon: <Flame className="w-8 h-8 text-rose-500" />,
      color: 'border-rose-500/30 hover:border-rose-500/60 bg-rose-500/5',
      accent: 'bg-rose-500',
      specs: 'Spawn Rate: 1.2s'
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-12 relative">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="absolute top-12 left-12 flex items-center gap-2 text-white/40 hover:text-white transition-colors uppercase tracking-widest font-black italic text-xs"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Menu
      </motion.button>

      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-10 h-10 text-primary animate-pulse" />
            <h2 className="text-6xl font-black italic text-white tracking-tighter">PRACTICE MODE</h2>
        </div>
        <div className="h-1 w-48 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-4" />
        <p className="text-white/40 font-bold uppercase tracking-[0.4em] text-xs">Select your neural simulation intensity</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {difficulties.map((diff, index) => (
          <motion.button
            key={diff.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(diff.id)}
            className={`group relative p-8 rounded-2xl border-2 transition-all text-left flex flex-col items-start gap-6 overflow-hidden ${diff.color}`}
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 ${diff.accent} opacity-0 group-hover:opacity-10 blur-[80px] transition-opacity`} />
            
            <div className={`p-4 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform`}>
              {diff.icon}
            </div>

            <div>
              <div className="text-2xl font-black italic text-white mb-2 tracking-tight uppercase">{diff.name}</div>
              <div className="text-sm text-white/40 font-medium leading-relaxed">{diff.desc}</div>
            </div>

            <div className="mt-auto w-full pt-6 border-t border-white/5 flex flex-col gap-2">
                <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{diff.specs}</div>
                <div className={`h-1 w-full bg-white/5 rounded-full overflow-hidden`}>
                    <motion.div 
                        className={`h-full ${diff.accent}`}
                        initial={{ width: 0 }}
                        animate={{ width: diff.id === 'EASY' ? '33%' : diff.id === 'MEDIUM' ? '66%' : '100%' }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                    />
                </div>
            </div>

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase text-white ${diff.accent}`}>Select</div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default PracticeDifficulty;
