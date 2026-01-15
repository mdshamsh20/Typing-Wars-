import React from 'react';
import { motion } from 'framer-motion';
import { Play, Shield, Terminal, Zap } from 'lucide-react';
import { soundManager } from '../../utils/SoundManager';

const Menu = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-12"
      >
        <h1 className="text-8xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-primary via-secondary to-accent drop-shadow-2xl">
          TYPING WARS
        </h1>
        <p className="text-white/40 font-bold tracking-[0.3em] uppercase mt-2">
          Defend the digital frontier
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <MenuButton 
          icon={<Play className="w-6 h-6" />}
          title="Campaign"
          desc="Defeat the rogue AI cores"
          onClick={() => onStart('CAMPAIGN')}
          variant="primary"
        />
        <MenuButton 
          icon={<Zap className="w-6 h-6" />}
          title="Practice"
          desc="Sharpen your keystrokes"
          onClick={() => onStart('PRACTICE')}
        />
        <MenuButton 
          icon={<Terminal className="w-6 h-6" />}
          title="Multiplayer"
          desc="Duel in real-time"
          onClick={() => onStart('MULTIPLAYER')}
        />
        <MenuButton 
          icon={<Shield className="w-6 h-6" />}
          title="Arsenal"
          desc="Unlock skins & themes"
          onClick={() => onStart('ARSENAL')}
        />
      </motion.div>

      <motion.div 
        className="mt-12 text-white/20 text-xs font-medium max-w-md leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        PRESS ANY BUTTON TO INITIATE SYSTEM OVERRIDE. 
        ENSURE YOUR BIOMETRIC UPLINK IS STABLE.
      </motion.div>
    </div>
  );
};

const MenuButton = ({ icon, title, desc, onClick, variant = 'secondary', disabled = false }) => (
  <button
    onClick={() => {
      soundManager.playKeySound('large');
      onClick();
    }}
    disabled={disabled}
    className={`group relative flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 ${
      disabled 
        ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/5' 
        : variant === 'primary'
          ? 'border-primary/50 bg-primary/10 hover:bg-primary/20 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20'
          : 'border-white/10 bg-white/5 hover:bg-white/10 hover:scale-[1.02]'
    }`}
  >
    <div className={`p-3 rounded-xl ${variant === 'primary' ? 'bg-primary text-white' : 'bg-white/10 text-white/60'} group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <div className="text-left">
      <div className="font-bold text-lg text-white group-hover:text-primary transition-colors">{title}</div>
      <div className="text-sm text-white/40">{desc}</div>
    </div>
    {!disabled && (
      <div className="absolute top-4 right-4 text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        READY
      </div>
    )}
  </button>
);

export default Menu;
