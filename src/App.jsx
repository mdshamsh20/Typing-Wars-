import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameLogic } from './hooks/useGameLogic';
import Enemy from './components/Game/Enemy';
import HUD from './components/Game/HUD';
import Menu from './components/UI/Menu';
import GameOver from './components/UI/GameOver';
import SplashScreen from './components/UI/SplashScreen';
import Arsenal from './components/UI/Arsenal';
import Multiplayer from './components/UI/Multiplayer';
import PracticeDifficulty from './components/UI/PracticeDifficulty';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState('MENU'); // MENU, ARSENAL, MULTIPLAYER, PRACTICE_DIFF

  const {
    gameState,
    gameMode,
    difficulty,
    enemies,
    score,
    combo,
    stats,
    maxCombo,
    playerHealth,
    isDamaged,
    isGlitching,
    rank,
    startGame,
    handleKeyDown,
    setGameState
  } = useGameLogic();

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleStart = (mode) => {
    if (mode === 'ARSENAL') {
      setCurrentView('ARSENAL');
    } else if (mode === 'MULTIPLAYER') {
      setCurrentView('MULTIPLAYER');
    } else if (mode === 'PRACTICE') {
      setCurrentView('PRACTICE_DIFF');
    } else {
      setCurrentView('GAME');
      startGame(mode);
    }
  };

  const handlePracticeSelect = (diff) => {
    setCurrentView('GAME');
    startGame('PRACTICE', diff);
  };

  const handleBackToMenu = () => {
    setCurrentView('MENU');
    setGameState('MENU');
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className={`game-container ${isDamaged ? 'shake damage-flash' : ''} ${isGlitching ? 'glitch-text' : ''}`}>
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[20%] w-[1px] h-full bg-gradient-to-b from-transparent via-primary to-transparent" />
        <div className="absolute top-0 left-[40%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="absolute top-0 left-[60%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="absolute top-0 left-[80%] w-[1px] h-full bg-gradient-to-b from-transparent via-secondary to-transparent" />
      </div>

      <AnimatePresence mode="wait">
        {currentView === 'MENU' && gameState === 'MENU' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="h-full"
          >
            <Menu onStart={handleStart} />
          </motion.div>
        )}

        {currentView === 'ARSENAL' && (
          <motion.div
            key="arsenal"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="h-full"
          >
            <Arsenal onBack={handleBackToMenu} />
          </motion.div>
        )}

        {currentView === 'MULTIPLAYER' && (
          <motion.div
            key="multiplayer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="h-full"
          >
            <Multiplayer onBack={handleBackToMenu} />
          </motion.div>
        )}

        {currentView === 'PRACTICE_DIFF' && (
          <motion.div
            key="practice_diff"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="h-full"
          >
            <PracticeDifficulty onSelect={handlePracticeSelect} onBack={handleBackToMenu} />
          </motion.div>
        )}

        {gameState === 'PLAYING' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full relative"
          >
            <HUD 
              score={score} 
              combo={combo} 
              stats={stats} 
              health={playerHealth} 
              rank={rank} 
              difficulty={difficulty}
              mode={gameMode}
              onHome={handleBackToMenu}
            />
            
            {gameMode === 'PRACTICE' && (
              <div className="absolute top-24 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary/20 border border-primary/50 text-primary text-[10px] font-bold uppercase tracking-[0.3em] rounded-full z-10">
                Practice Mode Active - No Hull Damage
              </div>
            )}

            <div className="absolute inset-0 pt-32 pb-12 pointer-events-none">
              <AnimatePresence>
                {enemies.map(enemy => (
                  <Enemy key={enemy.id} enemy={enemy} />
                ))}
              </AnimatePresence>
            </div>

            {/* Input Overlay Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
               <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.4em] mb-4">
                 Neural Link Active
               </div>
               <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full glow" />
            </div>
          </motion.div>
        )}

        {gameState === 'GAMEOVER' && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            <GameOver 
              score={score} 
              stats={stats} 
              maxCombo={maxCombo} 
              rank={rank}
              onRestart={() => startGame(gameMode, difficulty)}
              onMenu={handleBackToMenu}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
