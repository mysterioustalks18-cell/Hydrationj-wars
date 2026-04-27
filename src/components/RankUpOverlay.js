import React, { useEffect } from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';

export default function RankUpOverlay() {
  const { rankUp, setRankUp } = useGame();

  useEffect(() => {
    if (!rankUp) return;
    const t = setTimeout(() => setRankUp(null), 2800);
    return () => clearTimeout(t);
  }, [rankUp, setRankUp]);

  if (!rankUp) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 300,
        background: 'rgba(7,7,9,0.94)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'rankUpIn 0.4s cubic-bezier(0.34,1.56,0.64,1)',
      }}
    >
      <div
        style={{
          fontSize: 72,
          marginBottom: 20,
          animation: 'spinIn 0.6s cubic-bezier(0.34,1.56,0.64,1)',
          filter: `drop-shadow(0 0 24px ${C.gold})`,
        }}
      >
        🏆
      </div>

      <div
        style={{
          color: C.gold,
          fontFamily: C.fontDisplay,
          fontWeight: 800,
          fontSize: 12,
          letterSpacing: 5,
          marginBottom: 10,
          textShadow: `0 0 20px ${C.gold}`,
        }}
      >
        RANK UP
      </div>

      <div
        style={{
          color: C.white,
          fontFamily: C.fontDisplay,
          fontWeight: 800,
          fontSize: 56,
          lineHeight: 1,
          textShadow: `0 0 40px ${C.primary}`,
        }}
      >
        #{rankUp}
      </div>

      <div
        style={{
          color: C.mutedLight,
          fontFamily: C.fontBody,
          fontSize: 15,
          marginTop: 12,
        }}
      >
        You're climbing the ranks.
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 36 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: C.gold,
              boxShadow: `0 0 8px ${C.gold}`,
              animation: `bounce 0.45s ${i * 0.09}s ease-out infinite alternate`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
