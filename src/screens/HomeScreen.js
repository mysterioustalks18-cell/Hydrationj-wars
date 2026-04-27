import React, { useState, useCallback } from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';
import GlowRing from '../components/GlowRing';
import Button from '../components/Button';
import XPBar from '../components/XPBar';

function ScoreParticle({ value, id, onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '28%',
        left: '50%',
        transform: 'translateX(-50%)',
        color: C.primary,
        fontFamily: C.fontDisplay,
        fontWeight: 800,
        fontSize: 26,
        pointerEvents: 'none',
        zIndex: 60,
        textShadow: `0 0 20px ${C.primary}`,
        animation: 'particleFly 0.9s ease-out forwards',
        whiteSpace: 'nowrap',
      }}
    >
      {value}
    </div>
  );
}

export default function HomeScreen() {
  const { score, xp, topPercent, drink, setScreen } = useGame();
  const [particles, setParticles] = useState([]);
  const [pulse, setPulse]         = useState(false);
  const [warning, setWarning]     = useState(false);

  const handleDrink = useCallback((ml) => {
    drink(ml);
    setPulse(true);
    setTimeout(() => setPulse(false), 700);
    const id = Date.now() + Math.random();
    const gain = ml >= 1000 ? 5 : ml >= 500 ? 3 : 2;
    setParticles(p => [...p, { id, val: `+${gain}` }]);
    setTimeout(() => setParticles(p => p.filter(x => x.id !== id)), 1000);
  }, [drink]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 22px 0',
        position: 'relative',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Ambient bg glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 280,
          height: 280,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${C.primary}${pulse ? '12' : '07'} 0%, transparent 70%)`,
          pointerEvents: 'none',
          transition: 'all 0.6s',
        }}
      />

      {/* Header */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 14,
          zIndex: 2,
        }}
      >
        <div>
          <div
            style={{
              color: C.white,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: 0.3,
            }}
          >
            HYDRATION WARS
          </div>
          <div
            style={{
              color: C.muted,
              fontFamily: C.fontBody,
              fontSize: 10,
              letterSpacing: 2.5,
              marginTop: 1,
            }}
          >
            DRINK WATER. LEVEL UP.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div
            style={{
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
              borderRadius: 10,
              padding: '4px 10px',
              color: C.primary,
              fontFamily: C.fontDisplay,
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            ⚡ {xp.toLocaleString()} XP
          </div>
          <span style={{ color: C.muted, fontSize: 18, cursor: 'pointer' }}>🔔</span>
        </div>
      </div>

      {/* Score Ring */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 10,
          zIndex: 2,
        }}
      >
        <GlowRing score={score} size={188} stroke={5} animate />

        <div style={{ position: 'absolute', textAlign: 'center' }}>
          <div
            style={{
              color: pulse ? C.primary : C.white,
              fontSize: 54,
              fontWeight: 800,
              fontFamily: C.fontDisplay,
              lineHeight: 1,
              transition: 'all 0.3s',
              textShadow: pulse ? `0 0 48px ${C.primary}, 0 0 80px ${C.primary}55` : 'none',
              animation: pulse ? 'countUp 0.3s ease' : 'none',
            }}
          >
            {score}
          </div>
          <div
            style={{
              color: C.muted,
              fontSize: 9,
              letterSpacing: 2.5,
              fontFamily: C.fontBody,
              marginTop: 3,
            }}
          >
            HYDRATION SCORE
          </div>
          <div
            style={{
              color: C.success,
              fontSize: 12,
              fontFamily: C.fontDisplay,
              fontWeight: 700,
              marginTop: 5,
              textShadow: `0 0 10px ${C.success}`,
            }}
          >
            TOP {topPercent}%
          </div>
        </div>

        {particles.map(p => (
          <ScoreParticle
            key={p.id}
            id={p.id}
            value={p.val}
            onDone={() => setParticles(prev => prev.filter(x => x.id !== p.id))}
          />
        ))}
      </div>

      {/* XP Bar */}
      <div style={{ width: '100%', marginBottom: 12, padding: '0 2px', zIndex: 2 }}>
        <XPBar xp={xp} max={3200} label="Level 12 → 13" />
      </div>

      {/* Warning */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 14,
          padding: '10px 14px',
          borderRadius: 14,
          background: C.dangerDim,
          border: `1px solid ${C.danger}33`,
          width: '100%',
          zIndex: 2,
          animation: warning ? 'warningShake 0.4s ease' : 'none',
        }}
      >
        <span style={{ fontSize: 14 }}>📉</span>
        <span style={{ color: C.danger, fontFamily: C.fontBody, fontSize: 13 }}>
          You'll drop to <strong>{Math.max(0, score - 4)}</strong> in 2 hours · AquaForce is watching
        </span>
      </div>

      {/* Primary CTA */}
      <div style={{ width: '100%', marginBottom: 10, zIndex: 2 }}>
        <Button variant="primary" onClick={() => handleDrink(250)}>
          💧  DRINK WATER
        </Button>
      </div>

      {/* Quick pills */}
      <div style={{ display: 'flex', gap: 10, width: '100%', marginBottom: 14, zIndex: 2 }}>
        {[
          { label: '+250ml', ml: 250 },
          { label: '+500ml', ml: 500 },
          { label: '+1L',    ml: 1000 },
        ].map(({ label, ml }) => (
          <button
            key={ml}
            onClick={() => handleDrink(ml)}
            style={{
              flex: 1,
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
              color: C.mutedLight,
              borderRadius: 14,
              padding: '12px 0',
              fontFamily: C.fontDisplay,
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.95)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Clan strip */}
      <button
        onClick={() => setScreen('clan')}
        style={{
          width: '100%',
          padding: '13px 16px',
          borderRadius: 16,
          background: C.surfaceHigh,
          border: `1px solid ${C.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          marginBottom: 8,
          transition: 'all 0.2s',
          zIndex: 2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 22 }}>⚔️</span>
          <div style={{ textAlign: 'left' }}>
            <div
              style={{
                color: C.white,
                fontFamily: C.fontDisplay,
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              AquaForce Clan
            </div>
            <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginTop: 1 }}>
              Clan War · 2h 14m left
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              color: C.success,
              fontFamily: C.fontDisplay,
              fontWeight: 700,
              fontSize: 15,
              textShadow: `0 0 10px ${C.success}`,
            }}
          >
            🏆 #1
          </div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 10 }}>Leading</div>
        </div>
      </button>
    </div>
  );
}
