import React from 'react';
import { motion } from 'framer-motion';

const Enemy = ({ enemy }) => {
  const { word, currentWordIndex, x, y, color, name } = enemy;
  
  const isRecentlyHit = enemy.lastHitTime && (Date.now() - enemy.lastHitTime < 100);
  
  return (
    <motion.div
      className="absolute flex flex-col items-center -translate-x-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isRecentlyHit ? [1, 1.2, 1] : 1,
        opacity: 1,
        x: isRecentlyHit ? [-2, 2, -2, 2, 0] : 0
      }}
      transition={{ 
        scale: { duration: 0.1 },
        x: { duration: 0.1 }
      }}
      exit={{ scale: 0, opacity: 0 }}
    >
      {/* Enemy Label */}
      <div className={`px-2 py-0.5 bg-gradient-to-r ${color} rounded-t-md text-[10px] font-bold uppercase tracking-wider text-white shadow-lg`}>
        {name}
      </div>
      
      {/* Word Box */}
      <div className="glass-panel px-4 py-2 flex items-center gap-[2px] min-w-max border-white/20 shadow-xl">
        {word.split('').map((char, i) => (
          <span
            key={i}
            className={`word-node transition-colors duration-150 ${
              i < currentWordIndex
                ? 'character-correct'
                : i === currentWordIndex
                ? 'character-pending typing-cursor'
                : 'character-pending'
            }`}
          >
            {char}
          </span>
        ))}
      </div>
      
      {/* HP Bar */}
      <div className="w-full h-1 bg-white/10 mt-1 rounded-full overflow-hidden blur-[0.5px]">
        <motion.div 
          className={`h-full ${enemy.health / enemy.hp > 0.3 ? 'bg-primary-light' : 'bg-rose-500'}`}
          initial={{ width: "100%" }}
          animate={{ width: `${(enemy.health / enemy.hp) * 100}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>
    </motion.div>
  );
};

export default Enemy;
