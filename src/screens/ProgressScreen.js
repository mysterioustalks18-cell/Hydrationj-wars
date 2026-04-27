import React, { useState } from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';

const BAR_DATA = {
  Day:   [0.4, 0.7, 0.8, 1.0, 1.2, 1.4, 0.9],
  Week:  [1.8, 2.2, 1.6, 2.8, 3.0, 2.4, 2.1],
  Month: [18, 22, 19, 26, 28, 24, 21, 18, 23, 25, 22, 20],
};

const BAR_LABELS = {
  Day:   ['6AM','9AM','12PM','3PM','6PM','9PM','Now'],
  Week:  ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  Month: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'],
};

export default function ProgressScreen() {
  const { totalDrinks, totalML, streak, setScreen } = useGame();
  const [period, setPeriod] = useState('Day');

  const bars   = BAR_DATA[period];
  const labels = BAR_LABELS[period];
  const maxH   = Math.max(...bars);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 22px 0',
        overflowY: 'auto',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, flexShrink: 0 }}>
        <button
          onClick={() => setScreen('home')}
          style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer' }}
        >
          ←
        </button>
        <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 18 }}>
          PROGRESS
        </div>
      </div>

      {/* Period selector */}
      <div
        style={{
          display: 'flex',
          background: C.surfaceHigh,
          borderRadius: 14,
          padding: 3,
          marginBottom: 20,
          border: `1px solid ${C.border}`,
          flexShrink: 0,
        }}
      >
        {['Day', 'Week', 'Month'].map(p => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            style={{
              flex: 1,
              background: period === p ? C.primary : 'none',
              border: 'none',
              borderRadius: 11,
              padding: '9px 0',
              color: period === p ? C.bg : C.muted,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
              transition: 'all 0.22s',
              boxShadow: period === p ? `0 0 14px ${C.primary}55` : 'none',
            }}
          >
            {p.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Total summary */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 18,
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 12 }}>Today</div>
          <div
            style={{
              color: C.white,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 32,
              lineHeight: 1.1,
            }}
          >
            {(totalML / 1000).toFixed(1)}L{' '}
            <span style={{ color: C.muted, fontSize: 18, fontWeight: 400 }}>/ 3.0L</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              color: C.success,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 15,
              textShadow: `0 0 10px ${C.success}`,
            }}
          >
            {Math.round((totalML / 3000) * 100)}%
          </div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11 }}>of daily goal</div>
        </div>
      </div>

      {/* Bar chart */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: period === 'Month' ? 5 : 8,
          height: 110,
          marginBottom: 10,
          padding: '0 2px',
          flexShrink: 0,
        }}
      >
        {bars.map((h, i) => {
          const pct     = (h / maxH) * 100;
          const isLatest = i === bars.length - 1;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%',
              }}
            >
              <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end' }}>
                <div
                  style={{
                    width: '100%',
                    borderRadius: '5px 5px 0 0',
                    height: `${pct}%`,
                    background: isLatest
                      ? `linear-gradient(180deg, ${C.success}, ${C.primary})`
                      : `${C.primary}44`,
                    boxShadow: isLatest ? `0 0 14px ${C.primary}77` : 'none',
                    transition: 'height 0.7s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'flex',
          gap: period === 'Month' ? 5 : 8,
          marginBottom: 20,
          flexShrink: 0,
        }}
      >
        {labels.map((l, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              color: i === labels.length - 1 ? C.primary : C.muted,
              fontFamily: C.fontBody,
              fontSize: period === 'Month' ? 8 : 9,
              textAlign: 'center',
            }}
          >
            {l}
          </div>
        ))}
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { label: 'Glasses', val: String(totalDrinks) },
          { label: 'Best Streak', val: `${streak}d` },
          { label: 'This Week', val: '18.2L' },
        ].map(({ label, val }) => (
          <div
            key={label}
            style={{
              padding: '14px 10px',
              borderRadius: 16,
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: C.white,
                fontFamily: C.fontDisplay,
                fontWeight: 800,
                fontSize: 18,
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
