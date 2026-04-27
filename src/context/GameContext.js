import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { LEADERBOARD } from '../constants';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [onboarded, setOnboarded]   = useState(false);
  const [screen, setScreen]         = useState('home');
  const [score, setScore]           = useState(72);
  const [xp, setXP]                 = useState(2760);
  const [streak, setStreak]         = useState(14);
  const [toasts, setToasts]         = useState([]);
  const [rankUp, setRankUp]         = useState(null);
  const [totalDrinks, setTotalDrinks] = useState(7);
  const [totalML, setTotalML]       = useState(2400);
  const [clanScore, setClanScore]   = useState(312);
  const prevRank                    = useRef(3);
  const toastQueue                  = useRef([]);

  const addToast = useCallback((msg, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t.slice(-1), { id, msg, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(t => t.filter(x => x.id !== id));
  }, []);

  const drink = useCallback((ml = 250) => {
    const scoreGain = ml >= 1000 ? 5 : ml >= 500 ? 3 : 2;
    const xpGain    = ml >= 1000 ? 120 : ml >= 500 ? 70 : 40;

    setScore(prev => {
      const next = Math.min(100, prev + scoreGain);
      // Check rank change
      const board = LEADERBOARD
        .map(u => u.isUser ? { ...u, score: next } : u)
        .sort((a, b) => b.score - a.score);
      const newRank = board.findIndex(u => u.isUser) + 1;
      if (newRank < prevRank.current) {
        setRankUp(newRank);
        prevRank.current = newRank;
      }
      return next;
    });

    setXP(x => x + xpGain);
    setTotalDrinks(d => d + 1);
    setTotalML(m => m + ml);
    addToast(`+${xpGain} XP · Score increasing`, 'success');
  }, [addToast]);

  const drinkForClan = useCallback((ml = 300) => {
    drink(ml);
    setClanScore(s => s + 5);
    addToast('AquaForce +5 pts! Hero move 🏆', 'success');
  }, [drink, addToast]);

  // Score decay
  useEffect(() => {
    const t = setInterval(() => {
      setScore(s => Math.max(0, parseFloat((s - 0.1).toFixed(2))));
    }, 20000);
    return () => clearInterval(t);
  }, []);

  // Random live activity toasts
  const LIVE = [
    'Arjun drank 500ml 🔥',
    'Sneha hit 90 — moved to #1',
    'Ravi is closing in on you',
    'Clan War ends in 2h 14m ⚔️',
    '2X XP active for next 30 min ⚡',
  ];
  useEffect(() => {
    if (!onboarded) return;
    const t = setInterval(() => {
      addToast(LIVE[Math.floor(Math.random() * LIVE.length)], 'info');
    }, 14000);
    return () => clearInterval(t);
  }, [onboarded, addToast]);

  const displayScore = Math.round(score);
  const topPercent   = Math.max(1, Math.round((1 - score / 100) * 55 + 1));

  return (
    <GameContext.Provider value={{
      onboarded, setOnboarded,
      screen, setScreen,
      score: displayScore,
      rawScore: score,
      xp, streak,
      totalDrinks, totalML,
      clanScore, setClanScore,
      topPercent,
      drink, drinkForClan,
      toasts, addToast, removeToast,
      rankUp, setRankUp,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
