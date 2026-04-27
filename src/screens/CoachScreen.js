import React, { useState, useEffect, useCallback } from 'react';
import { C, COACH_MESSAGES } from '../constants';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';

export default function CoachScreen() {
  const { drink, addToast, setScreen } = useGame();
  const [idx, setIdx]   = useState(0);
  const [tone, setTone] = useState('Savage');
  const [fade, setFade] = useState(false);

  const next = useCallback(() => {
    setFade(true);
    setTimeout(() => {
      setIdx(i => (i + 1) % COACH_MESSAGES.length);
      setFade(false);
    }, 280);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 6500);
    return () => clearInterval(t);
  }, [next]);

  const msg = COACH_MESSAGES[idx];

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 22px 0',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 28,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => setScreen('home')}
            style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer' }}
          >
            ←
          </button>
          <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 18 }}>
            AI COACH
          </div>
        </div>

        {/* Tone selector */}
        <div style={{ display: 'flex', gap: 5 }}>
          {['Savage', 'Calm', 'Hype'].map(t => (
            <button
              key={t}
              onClick={() => setTone(t)}
              style={{
                background: tone === t ? C.primaryDim : 'none',
                border: `1px solid ${tone === t ? C.primary : C.border}`,
                color: tone === t ? C.primary : C.muted,
                borderRadius: 8,
                padding: '5px 10px',
                fontFamily: C.fontDisplay,
                fontWeight: 700,
                fontSize: 10,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Message card */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            padding: '32px 26px',
            borderRadius: 26,
            width: '100%',
            textAlign: 'center',
            background: C.surfaceHigh,
            border: `1px solid ${C.border}`,
            boxShadow: `0 0 80px ${C.primary}05, inset 0 1px 0 ${C.borderLight}`,
            opacity: fade ? 0 : 1,
            transform: fade ? 'translateY(8px) scale(0.98)' : 'translateY(0) scale(1)',
            transition: 'all 0.28s ease',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              color: C.primary,
              fontSize: 26,
              marginBottom: 20,
              textShadow: `0 0 16px ${C.primary}`,
            }}
          >
            ❝
          </div>
          <div
            style={{
              color: C.white,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 24,
              lineHeight: 1.35,
              marginBottom: 12,
              whiteSpace: 'pre-line',
            }}
          >
            {msg.text}
          </div>
          <div
            style={{
              color: C.primary,
              fontFamily: C.fontBody,
              fontSize: 15,
              fontWeight: 500,
            }}
          >
            {msg.sub}
          </div>
        </div>

        {/* Progress dots */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
          {COACH_MESSAGES.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === idx ? 22 : 6,
                height: 6,
                borderRadius: 3,
                background: i === idx ? C.primary : C.border,
                boxShadow: i === idx ? `0 0 8px ${C.primary}` : 'none',
                transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            />
          ))}
        </div>

        <div style={{ width: '100%', marginBottom: 10 }}>
          <Button
            variant="solid"
            onClick={() => {
              drink(250);
              addToast('Coach approved! +40 XP 💪', 'success');
            }}
          >
            FIX IT →
          </Button>
        </div>

        <Button variant="ghost" onClick={next} full>
          Next tip
        </Button>
      </div>
    </div>
  );
}
