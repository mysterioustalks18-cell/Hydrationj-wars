import React, { useState, useEffect } from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';

function ToastItem({ id, msg, type }) {
  const { removeToast } = useGame();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => removeToast(id), 320);
    }, 3000);
    return () => clearTimeout(t);
  }, [id, removeToast]);

  const color = type === 'danger' ? C.danger : type === 'success' ? C.success : C.primary;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '11px 16px',
        background: C.surfaceHigh,
        border: `1px solid ${color}55`,
        borderRadius: 14,
        boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 20px ${color}18`,
        marginBottom: 8,
        animation: visible ? 'toastIn 0.3s cubic-bezier(0.34,1.56,0.64,1)' : 'toastOut 0.3s ease forwards',
      }}
      onClick={() => { setVisible(false); setTimeout(() => removeToast(id), 300); }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 8px ${color}`,
          flexShrink: 0,
          animation: 'heartbeat 1.5s ease-in-out infinite',
        }}
      />
      <span style={{ color: C.white, fontFamily: C.fontBody, fontSize: 13, flex: 1, lineHeight: 1.4 }}>
        {msg}
      </span>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useGame();
  if (!toasts.length) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 64,
        left: 16,
        right: 16,
        zIndex: 999,
        pointerEvents: 'auto',
      }}
    >
      {toasts.map(t => (
        <ToastItem key={t.id} {...t} />
      ))}
    </div>
  );
}
