import React from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';
import GlowRing from '../components/GlowRing';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DONE  = [true, true, true, true, true, true, false];

export default function StreakScreen() {
  const { streak, setScreen } = useGame();

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 22px 0',
        overflowY: 'auto',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', marginBottom: 24 }}>
        <button
          onClick={() => setScreen('home')}
          style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer' }}
        >
          ←
        </button>
        <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 18 }}>
          STREAK
        </div>
      </div>

      {/* Ring */}
      <div style={{ position: 'relative', marginBottom: 18 }}>
        <GlowRing score={70} size={172} color={C.success} stroke={5} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: 28, lineHeight: 1 }}>🔥</span>
          <div
            style={{
              color: C.white,
              fontSize: 52,
              fontWeight: 800,
              fontFamily: C.fontDisplay,
              lineHeight: 1.05,
              textShadow: `0 0 20px ${C.success}55`,
            }}
          >
            {streak}
          </div>
          <div
            style={{
              color: C.muted,
              fontSize: 10,
              letterSpacing: 2.5,
              fontFamily: C.fontBody,
            }}
          >
            DAYS
          </div>
        </div>
      </div>

      <div
        style={{
          color: C.success,
          fontFamily: C.fontDisplay,
          fontSize: 14,
          fontWeight: 700,
          marginBottom: 28,
          textShadow: `0 0 14px ${C.success}`,
        }}
      >
        Personal best: 20 days
      </div>

      {/* Weekly calendar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
        {DAYS.map((d, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div
              style={{
                color: C.muted,
                fontFamily: C.fontBody,
                fontSize: 10,
                marginBottom: 7,
              }}
            >
              {d}
            </div>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: DONE[i] ? `${C.success}22` : C.surfaceHigh,
                border: `1.5px solid ${DONE[i] ? C.success : C.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                color: DONE[i] ? C.success : C.muted,
                boxShadow: DONE[i] ? `0 0 10px ${C.success}44` : 'none',
                transition: 'all 0.3s',
              }}
            >
              {DONE[i] ? '✓' : ''}
            </div>
          </div>
        ))}
      </div>

      {/* Streak Shield */}
      <div
        style={{
          width: '100%',
          padding: '16px 18px',
          borderRadius: 18,
          background: C.surfaceHigh,
          border: `1px solid ${C.border}`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 14,
        }}
      >
        <span style={{ fontSize: 26 }}>🛡️</span>
        <div>
          <div
            style={{
              color: C.primary,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 14,
            }}
          >
            Streak Shield Active
          </div>
          <div
            style={{
              color: C.muted,
              fontFamily: C.fontBody,
              fontSize: 12,
              marginTop: 3,
            }}
          >
            One miss won't break your streak today
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        {[
          { label: 'Current',  val: `${streak}d`, color: C.success },
          { label: 'Best',     val: '20d',         color: C.gold    },
          { label: 'Shields',  val: '2 left',      color: C.primary },
        ].map(({ label, val, color }) => (
          <div
            key={label}
            style={{
              flex: 1,
              padding: '12px 8px',
              borderRadius: 14,
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color,
                fontFamily: C.fontDisplay,
                fontWeight: 800,
                fontSize: 18,
                textShadow: `0 0 10px ${color}44`,
              }}
            >
              {val}
            </div>
            <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 10, marginTop: 4 }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
