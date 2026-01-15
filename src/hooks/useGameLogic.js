import { useState, useEffect, useRef, useCallback } from 'react';
import { ENEMY_TYPES } from '../constants/enemies';
import { getRandomWord } from '../constants/words';
import { soundManager } from '../utils/SoundManager';

export const useGameLogic = () => {
    const [gameState, setGameState] = useState('MENU'); // MENU, PLAYING, GAMEOVER, SPLASH
    const [gameMode, setGameMode] = useState('CAMPAIGN'); // CAMPAIGN, PRACTICE, MULTIPLAYER, ARSENAL
    const [difficulty, setDifficulty] = useState('MEDIUM'); // EASY, MEDIUM, HARD
    const [enemies, setEnemies] = useState([]);
    const [currentInput, setCurrentInput] = useState('');
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [maxCombo, setMaxCombo] = useState(0);
    const [stats, setStats] = useState({
        wpm: 0,
        accuracy: 100,
        totalChars: 0,
        correctChars: 0,
        startTime: null
    });

    const lastSpawnTime = useRef(0);
    const spawnRate = useRef(3000); // Start with 3s spawn rate
    const gameLoopRef = useRef();

    const [playerHealth, setPlayerHealth] = useState(100);
    const [isDamaged, setIsDamaged] = useState(false);
    const [isGlitching, setIsGlitching] = useState(false);
    const [lockedEnemyId, setLockedEnemyId] = useState(null);

    const getRank = (wpm) => {
        if (wpm >= 70) return 'DIAMOND';
        if (wpm >= 55) return 'PLATINUM';
        if (wpm >= 40) return 'GOLD';
        if (wpm >= 30) return 'SILVER';
        if (wpm >= 20) return 'BRONZE';
        return 'RECRUIT';
    };

    // Spawn a new enemy
    const spawnEnemy = useCallback(() => {
        const types = Object.keys(ENEMY_TYPES);
        // Boss spawn logic: every 5000 score (only in Campaign)
        const isBossJump = gameMode === 'CAMPAIGN' && Math.floor(score / 5000) > Math.floor((score - 100) / 5000);
        const randomType = isBossJump ? 'BOSS' : types[Math.floor(Math.random() * (types.length - 1))];
        const typeData = ENEMY_TYPES[randomType];

        const newEnemy = {
            id: Math.random().toString(36).substr(2, 9),
            ...typeData,
            word: getRandomWord(typeData.words),
            x: 10 + Math.random() * 80,
            y: -10,
            currentWordIndex: 0,
            health: typeData.hp
        };

        setEnemies(prev => [...prev, newEnemy]);
    }, [score, gameMode]);

    const startGame = (mode = 'CAMPAIGN', diff = 'MEDIUM') => {
        setGameMode(mode);
        setDifficulty(diff);
        setGameState('PLAYING');
        setEnemies([]);
        setScore(0);
        setCombo(0);
        setMaxCombo(0);
        setPlayerHealth(100);
        setStats({
            wpm: 0,
            accuracy: 100,
            totalChars: 0,
            correctChars: 0,
            startTime: Date.now()
        });
        lastSpawnTime.current = Date.now();

        if (mode === 'PRACTICE') {
            const rates = { EASY: 10000, MEDIUM: 4000, HARD: 2000 };
            spawnRate.current = rates[diff] || 4000;
        } else {
            spawnRate.current = 4000;
        }
    };

    const endGame = () => {
        setGameState('GAMEOVER');
    };

    // Main Game Loop
    useEffect(() => {
        if (gameState !== 'PLAYING') return;

        const update = () => {
            const now = Date.now();

            setEnemies(prev => {
                let totalDamage = 0;
                const next = prev.map(e => {
                    const nextY = e.y + e.speed * 0.25;
                    if (nextY >= 90) {
                        totalDamage += e.damage || 20;
                        return null; // Remove enemy
                    }
                    return { ...e, y: nextY };
                }).filter(Boolean);

                if (totalDamage > 0) {
                    setIsDamaged(true);
                    setTimeout(() => setIsDamaged(false), 200);

                    if (gameMode !== 'PRACTICE') {
                        setPlayerHealth(h => {
                            const nextH = h - totalDamage;
                            if (nextH <= 0) endGame();
                            return nextH;
                        });
                    }
                }

                return next;
            });

            if (now - lastSpawnTime.current > spawnRate.current) {
                spawnEnemy();
                lastSpawnTime.current = now;
                // Only ramp up difficulty in Campaign mode
                if (gameMode === 'CAMPAIGN') {
                    spawnRate.current = Math.max(800, spawnRate.current * 0.99);
                }
            }

            gameLoopRef.current = requestAnimationFrame(update);
        };

        gameLoopRef.current = requestAnimationFrame(update);
        return () => cancelAnimationFrame(gameLoopRef.current);
    }, [gameState, spawnEnemy]);

    // Handle Typing
    const handleKeyDown = useCallback((e) => {
        if (gameState !== 'PLAYING') return;

        const char = e.key;
        if (char.length !== 1) return;

        // Play mechanical sound
        soundManager.playKeySound(char === ' ' ? 'large' : 'regular');

        setEnemies(prev => {
            let matchFound = false;
            let targetId = lockedEnemyId;

            if (!targetId) {
                const target = prev.find(enemy => enemy.word[0] === char);
                if (target) {
                    targetId = target.id;
                    setLockedEnemyId(targetId);
                }
            }

            const nextEnemies = prev.map(enemy => {
                if (enemy.id === targetId) {
                    if (enemy.word[enemy.currentWordIndex] === char) {
                        matchFound = true;
                        const nextIndex = enemy.currentWordIndex + 1;

                        // Damage Calculation: Base 10 * Multiplier
                        const damage = 10 * (1 + (combo + 1) * 0.05);
                        const newHealth = enemy.health - damage;

                        if (nextIndex === enemy.word.length || newHealth <= 0) {
                            setLockedEnemyId(null);
                            setScore(s => s + enemy.reward * (1 + (combo + 1) * 0.1));
                            return null;
                        }
                        return { ...enemy, currentWordIndex: nextIndex, health: newHealth, lastHitTime: Date.now() };
                    }
                }
                return enemy;
            }).filter(Boolean);

            if (matchFound) {
                setCombo(prevCombo => {
                    const newCombo = prevCombo + 1;
                    if (newCombo > maxCombo) setMaxCombo(newCombo);
                    return newCombo;
                });
                setStats(s => ({
                    ...s,
                    correctChars: s.correctChars + 1,
                    totalChars: s.totalChars + 1
                }));
            } else {
                setCombo(0);
                setIsGlitching(true);
                setTimeout(() => setIsGlitching(false), 300);
                setLockedEnemyId(null);
                setStats(s => ({
                    ...s,
                    totalChars: s.totalChars + 1
                }));
                // Play error sound on mismatch
                soundManager.playErrorSound();
            }

            return nextEnemies;
        });
    }, [gameState, combo, maxCombo, lockedEnemyId]);

    // Sync Stats
    useEffect(() => {
        if (gameState === 'PLAYING') {
            const interval = setInterval(() => {
                setStats(s => {
                    const timeElapsed = (Date.now() - s.startTime) / 60000;
                    const wpm = timeElapsed > 0 ? Math.round((s.correctChars / 5) / timeElapsed) : 0;
                    const accuracy = s.totalChars > 0 ? Math.round((s.correctChars / s.totalChars) * 100) : 100;
                    return { ...s, wpm, accuracy };
                });
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [gameState]);

    return {
        gameState,
        setGameState,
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
        rank: getRank(stats.wpm),
        startGame,
        handleKeyDown
    };
};
