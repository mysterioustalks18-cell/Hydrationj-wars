import React, { useState, useEffect } from 'react';
import { C, LIVE_ACTIVITY } from '../constants';

export default function Ticker() {
  const [idx, setIdx]     = useState(0);
  const [show, setShow]   = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setShow(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % LIVE_ACTIVITY.length);
        setShow(true);
      }, 250);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '7px 18px',
        background: C.surface,
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: C.success,
          boxShadow: `0 0 8px ${C.success}`,
          flexShrink: 0,
          animation: 'heartbeat 1.4s ease-in-out infinite',
        }}
      />
      <div
        style={{
          color: C.mutedLight,
          fontFamily: C.fontBody,
          fontSize: 12,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          flex: 1,
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(4px)',
          transition: 'opacity 0.25s, transform 0.25s',
        }}
      >
        {LIVE_ACTIVITY[idx]}
      </div>
      <span style={{ color: C.muted, fontSize: 10, fontFamily: C.fontBody, flexShrink: 0 }}>LIVE</span>
    </div>
  );
}
