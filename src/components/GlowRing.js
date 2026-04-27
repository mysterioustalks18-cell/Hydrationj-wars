import React from 'react';
import { C } from '../constants';

export default function GlowRing({
  score = 0,
  size = 200,
  stroke = 5,
  color = C.primary,
  animate = true,
  bg = '#1A1A24',
}) {
  const clampedScore = Math.max(0, Math.min(100, score));
  const r = (size - stroke * 3) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clampedScore / 100) * circ;
  const filterId = `glow-${color.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      style={{ transform: 'rotate(-90deg)', display: 'block', flexShrink: 0 }}
    >
      <defs>
        <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`grad-${filterId}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={color === C.primary ? C.success : color} />
        </linearGradient>
      </defs>

      {/* Outer ambient ring */}
      <circle
        cx={size / 2} cy={size / 2} r={r + stroke}
        fill="none"
        stroke={`${color}08`}
        strokeWidth={stroke * 3}
      />

      {/* Track */}
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={bg}
        strokeWidth={stroke}
      />

      {/* Progress arc */}
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={`url(#grad-${filterId})`}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        filter={`url(#${filterId})`}
        style={{
          transition: animate
            ? 'stroke-dashoffset 0.9s cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'none',
        }}
      />
    </svg>
  );
}
