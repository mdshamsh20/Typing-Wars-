import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Check, Lock, Palette } from 'lucide-react';

const SKINS = [
  { id: 'default', name: 'Neural Blue', color: 'from-blue-500 to-indigo-600', locked: false },
  { id: 'crimson', name: 'Crimson Fury', color: 'from-rose-500 to-red-700', locked: true, price: 5000 },
  { id: 'emerald', name: 'Emerald Core', color: 'from-emerald-400 to-teal-600', locked: true, price: 10000 },
  { id: 'vapor', name: 'Vapor Wave', color: 'from-purple-400 to-pink-500', locked: true, price: 15000 },
  { id: 'void', name: 'Void Walker', color: 'from-slate-700 to-black', locked: true, price: 25000 },
];

const Arsenal = ({ onBack }) => {
  const [selected, setSelected] = useState('default');

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-12">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h2 className="text-5xl font-black italic text-white flex items-center justify-center gap-4">
          <Shield className="w-10 h-10 text-primary" />
          ARSENAL
        </h2>
        <p className="text-white/40 font-bold uppercase tracking-[0.2em] mt-2">Customize your neural uplink</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-12">
        {SKINS.map((skin) => (
          <motion.div
            key={skin.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`glass-panel p-6 cursor-pointer border-2 transition-all relative overflow-hidden ${
              selected === skin.id ? 'border-primary shadow-[0_0_30px_rgba(99,102,241,0.2)]' : 'border-white/5'
            }`}
            onClick={() => !skin.locked && setSelected(skin.id)}
          >
            <div className={`w-full h-32 rounded-xl bg-gradient-to-br ${skin.color} mb-4 relative flex items-center justify-center`}>
               {skin.locked && <Lock className="w-8 h-8 text-black/50" />}
               {selected === skin.id && <Check className="w-8 h-8 text-white drop-shadow-lg" />}
            </div>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold text-white uppercase tracking-wider">{skin.name}</div>
                <div className="text-xs text-white/40">{skin.locked ? `Requires ${skin.price} XP` : 'Available'}</div>
              </div>
              <Palette className="w-4 h-4 text-white/20" />
            </div>
            
            {skin.locked && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <span className="bg-white/10 px-4 py-2 rounded-full text-xs font-bold text-white border border-white/20 uppercase tracking-widest">
                  Locked
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <button 
        onClick={onBack}
        className="px-12 py-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-white font-bold transition-all uppercase tracking-[0.2em] italic"
      >
        Back to Core
      </button>
    </div>
  );
};

export default Arsenal;
