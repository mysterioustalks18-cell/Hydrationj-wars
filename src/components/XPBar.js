import React from 'react';
import { C } from '../constants';

export default function XPBar({ xp, max = 3200, label }) {
  const pct = Math.min(100, Math.max(0, (xp / max) * 100));
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ color: C.muted, fontSize: 11, fontFamily: C.fontBody }}>
          {label || 'XP Progress'}
        </span>
        <span style={{ color: C.mutedLight, fontSize: 11, fontFamily: C.fontBody }}>
          {xp.toLocaleString()} / {max.toLocaleString()}
        </span>
      </div>
      <div
        style={{
          height: 4,
          background: C.border,
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${C.primary}, ${C.success})`,
            borderRadius: 3,
            boxShadow: `0 0 10px ${C.primary}88`,
            transition: 'width 0.9s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        />
      </div>
    </div>
  );
}
