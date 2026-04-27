import React from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';
import GlowRing from '../components/GlowRing';
import XPBar from '../components/XPBar';

const STATS = (score) => [
  { label: 'Hydration', val: `${score}%`,                 color: C.primary  },
  { label: 'Vitality',  val: `${Math.round(score * 0.9)}%`, color: C.success  },
  { label: 'Focus',     val: `${Math.round(score * 0.85)}%`,color: '#FF9900'  },
  { label: 'Energy',    val: `${Math.round(score * 0.8)}%`, color: C.danger   },
];

export default function AvatarScreen() {
  const { score, xp, setScreen } = useGame();
  const status      = score >= 80 ? 'Strong' : score >= 60 ? 'Stable' : score >= 40 ? 'Weak' : 'Critical';
  const statusColor = score >= 80 ? C.success : score >= 60 ? C.primary : score >= 40 ? '#FF9900' : C.danger;
  const g           = score / 100;
  const hex         = (n) => Math.round(n * 255).toString(16).padStart(2, '0');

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
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', marginBottom: 18 }}>
        <button
          onClick={() => setScreen('home')}
          style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer' }}
        >
          ←
        </button>
        <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 18 }}>
          YOUR AVATAR
        </div>
      </div>

      {/* Avatar figure */}
      <div
        style={{
          position: 'relative',
          width: 180,
          height: 250,
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Ambient rings */}
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%,-50%)',
              width: 120 + i * 32,
              height: 120 + i * 32,
              borderRadius: '50%',
              border: `1px solid ${C.primary}${hex(g * [0.5, 0.25, 0.12][i])}`,
              transition: 'all 0.8s',
            }}
          />
        ))}

        {/* Human silhouette SVG */}
        <svg
          width="110"
          height="246"
          viewBox="0 0 120 260"
          style={{
            position: 'relative',
            zIndex: 2,
            filter: `drop-shadow(0 0 ${14 * g}px ${C.primary}) drop-shadow(0 0 ${32 * g}px ${C.primary}66)`,
            transition: 'filter 0.8s',
          }}
        >
          <ellipse cx="60" cy="27" rx="16" ry="18" fill={`${C.primary}${hex(g * 0.95)}`} />
          <path d="M36 48 Q60 42 84 48 L88 128 Q60 136 32 128 Z" fill={`${C.primary}${hex(g * 0.78)}`} />
          <rect x="13" y="52" width="19" height="64" rx="8" fill={`${C.primary}${hex(g * 0.65)}`} />
          <rect x="88" y="52" width="19" height="64" rx="8" fill={`${C.primary}${hex(g * 0.65)}`} />
          <rect x="37" y="130" width="19" height="92" rx="8" fill={`${C.primary}${hex(g * 0.78)}`} />
          <rect x="64" y="130" width="19" height="92" rx="8" fill={`${C.primary}${hex(g * 0.78)}`} />
        </svg>

        {/* Ground glow */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 80,
            height: 14,
            borderRadius: '50%',
            background: `radial-gradient(ellipse, ${C.primary}${hex(g * 0.4)} 0%, transparent 70%)`,
            transition: 'all 0.8s',
          }}
        />

        {/* Score badge */}
        <div
          style={{
            position: 'absolute',
            top: -8,
            right: -8,
            background: C.surfaceHigh,
            border: `1.5px solid ${C.border}`,
            borderRadius: 11,
            padding: '4px 9px',
            color: C.primary,
            fontFamily: C.fontDisplay,
            fontWeight: 800,
            fontSize: 14,
            boxShadow: `0 0 12px ${C.primary}33`,
          }}
        >
          {score}
        </div>
      </div>

      {/* Status Badge */}
      <div
        style={{
          padding: '10px 28px',
          borderRadius: 14,
          marginBottom: 18,
          background: `${statusColor}18`,
          border: `1.5px solid ${statusColor}44`,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          transition: 'all 0.5s',
        }}
      >
        <div
          style={{
            width: 9,
            height: 9,
            borderRadius: '50%',
            background: statusColor,
            boxShadow: `0 0 10px ${statusColor}`,
            animation: 'heartbeat 1.6s ease-in-out infinite',
          }}
        />
        <span style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 700, fontSize: 15 }}>
          Status:{' '}
          <span style={{ color: statusColor, textShadow: `0 0 10px ${statusColor}55` }}>
            {status}
          </span>
        </span>
      </div>

      {/* Level progress */}
      <div style={{ width: '100%', marginBottom: 18 }}>
        <XPBar xp={score} max={100} label="Next level at 80" />
      </div>

      {/* Stat grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          width: '100%',
          marginBottom: 8,
        }}
      >
        {STATS(score).map(({ label, val, color }) => (
          <div
            key={label}
            style={{
              padding: '13px 16px',
              borderRadius: 16,
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
            }}
          >
            <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginBottom: 5 }}>
              {label}
            </div>
            <div
              style={{
                color,
                fontFamily: C.fontDisplay,
                fontWeight: 800,
                fontSize: 20,
                textShadow: `0 0 12px ${color}44`,
              }}
            >
              {val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
