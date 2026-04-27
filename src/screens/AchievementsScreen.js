import React, { useState } from 'react';
import { C, ACHIEVEMENTS, RARITY_COLORS } from '../constants';
import { useGame } from '../context/GameContext';

export default function AchievementsScreen() {
  const { setScreen } = useGame();
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Common', 'Rare', 'Epic', 'Legendary'];
  const filtered = filter === 'All'
    ? ACHIEVEMENTS
    : ACHIEVEMENTS.filter(a => a.rarity === filter);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 22px 0',
        overflow: 'hidden',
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
          ACHIEVEMENTS
        </div>
        <div
          style={{
            marginLeft: 'auto',
            color: C.muted,
            fontFamily: C.fontBody,
            fontSize: 12,
          }}
        >
          {ACHIEVEMENTS.filter(a => a.done).length}/{ACHIEVEMENTS.length} unlocked
        </div>
      </div>

      {/* Summary bar */}
      <div
        style={{
          padding: '12px 16px',
          borderRadius: 14,
          background: C.surfaceHigh,
          border: `1px solid ${C.border}`,
          marginBottom: 16,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: C.mutedLight, fontFamily: C.fontBody, fontSize: 12 }}>
            Overall completion
          </span>
          <span style={{ color: C.primary, fontFamily: C.fontDisplay, fontSize: 12, fontWeight: 700 }}>
            {Math.round((ACHIEVEMENTS.filter(a => a.done).length / ACHIEVEMENTS.length) * 100)}%
          </span>
        </div>
        <div style={{ height: 4, background: C.border, borderRadius: 2, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${(ACHIEVEMENTS.filter(a => a.done).length / ACHIEVEMENTS.length) * 100}%`,
              background: `linear-gradient(90deg, ${C.primary}, ${C.success})`,
              borderRadius: 2,
              boxShadow: `0 0 8px ${C.primary}`,
            }}
          />
        </div>
      </div>

      {/* Filter pills */}
      <div
        style={{
          display: 'flex',
          gap: 6,
          marginBottom: 16,
          flexShrink: 0,
          overflowX: 'auto',
          paddingBottom: 2,
        }}
      >
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              flexShrink: 0,
              background: filter === f
                ? f === 'All' ? C.primary : `${RARITY_COLORS[f]}22`
                : C.surfaceHigh,
              border: `1px solid ${filter === f
                ? f === 'All' ? C.primary : RARITY_COLORS[f]
                : C.border}`,
              color: filter === f
                ? f === 'All' ? C.bg : RARITY_COLORS[f]
                : C.muted,
              borderRadius: 20,
              padding: '7px 14px',
              fontFamily: C.fontDisplay,
              fontWeight: 700,
              fontSize: 11,
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: filter === f && f !== 'All'
                ? `0 0 10px ${RARITY_COLORS[f]}33`
                : 'none',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Achievement list */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {filtered.map((a, idx) => {
          const progVal = a.prog
            ? parseInt(a.prog.split('/')[0])
            : null;
          const progMax = a.prog
            ? parseInt(a.prog.split('/')[1])
            : null;
          const progPct = progVal !== null ? (progVal / progMax) * 100 : 100;

          return (
            <div
              key={a.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 16px',
                borderRadius: 18,
                marginBottom: 10,
                background: a.done ? C.successDim : C.surfaceHigh,
                border: `1px solid ${a.done ? `${C.success}33` : C.border}`,
                boxShadow: a.done ? `0 0 16px ${C.success}10` : 'none',
                animation: `slideUp 0.3s ${idx * 0.05}s ease both`,
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  flexShrink: 0,
                  background: a.done
                    ? `${C.success}20`
                    : `${RARITY_COLORS[a.rarity]}12`,
                  border: `1.5px solid ${a.done
                    ? `${C.success}55`
                    : `${RARITY_COLORS[a.rarity]}44`}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  boxShadow: a.done
                    ? `0 0 18px ${C.success}30`
                    : `0 0 12px ${RARITY_COLORS[a.rarity]}18`,
                }}
              >
                {a.icon}
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <div
                    style={{
                      color: a.done ? C.white : C.mutedLight,
                      fontFamily: C.fontDisplay,
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    {a.name}
                  </div>
                  <div
                    style={{
                      color: RARITY_COLORS[a.rarity],
                      fontFamily: C.fontDisplay,
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: 1,
                      opacity: 0.9,
                    }}
                  >
                    {a.rarity.toUpperCase()}
                  </div>
                </div>

                <div
                  style={{
                    color: C.muted,
                    fontFamily: C.fontBody,
                    fontSize: 12,
                    marginBottom: a.prog ? 8 : 0,
                    lineHeight: 1.4,
                  }}
                >
                  {a.desc}
                </div>

                {a.prog && (
                  <div>
                    <div
                      style={{
                        height: 3,
                        background: C.border,
                        borderRadius: 2,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${progPct}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${RARITY_COLORS[a.rarity]}, ${C.primary})`,
                          borderRadius: 2,
                          transition: 'width 0.8s cubic-bezier(0.34,1.56,0.64,1)',
                        }}
                      />
                    </div>
                    <div
                      style={{
                        color: C.muted,
                        fontFamily: C.fontBody,
                        fontSize: 10,
                        marginTop: 4,
                        textAlign: 'right',
                      }}
                    >
                      {a.prog}
                    </div>
                  </div>
                )}
              </div>

              {/* Status */}
              <div style={{ flexShrink: 0 }}>
                {a.done ? (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: `${C.success}22`,
                      border: `1.5px solid ${C.success}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: C.success,
                      fontSize: 14,
                      boxShadow: `0 0 10px ${C.success}44`,
                    }}
                  >
                    ✓
                  </div>
                ) : (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: C.surface,
                      border: `1.5px solid ${C.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: C.muted,
                      fontSize: 12,
                    }}
                  >
                    🔒
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: C.muted,
              fontFamily: C.fontBody,
              fontSize: 14,
            }}
          >
            No achievements in this category yet.
          </div>
        )}
      </div>
    </div>
  );
}
