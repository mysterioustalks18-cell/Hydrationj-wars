import React, { useState } from 'react';
import { C } from '../constants';

const VARIANTS = {
  primary: { bg: C.primaryDim,  border: C.primary,  text: C.primary,  glow: C.primaryGlow },
  danger:  { bg: C.dangerDim,   border: C.danger,   text: C.danger,   glow: `${C.danger}44` },
  success: { bg: C.successDim,  border: C.success,  text: C.success,  glow: `${C.success}44` },
  ghost:   { bg: 'transparent', border: C.border,   text: C.mutedLight,glow: 'transparent' },
  solid:   { bg: C.primary,     border: C.primary,  text: C.bg,       glow: C.primaryGlow },
  solidDanger: { bg: C.danger,  border: C.danger,   text: C.white,    glow: `${C.danger}44` },
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  small = false,
  full = true,
  disabled = false,
  style: extraStyle = {},
}) {
  const [pressed, setPressed]   = useState(false);
  const [rippling, setRippling] = useState(false);
  const col = VARIANTS[variant] || VARIANTS.primary;

  const handle = () => {
    if (disabled) return;
    setPressed(true);
    setRippling(true);
    setTimeout(() => setPressed(false), 180);
    setTimeout(() => setRippling(false), 500);
    onClick?.();
  };

  return (
    <button
      onClick={handle}
      disabled={disabled}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: col.bg,
        border: `1.5px solid ${col.border}`,
        color: col.text,
        borderRadius: small ? 12 : 20,
        padding: small ? '9px 20px' : '16px 24px',
        fontFamily: C.fontDisplay,
        fontWeight: 700,
        fontSize: small ? 13 : 15,
        letterSpacing: 0.8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        width: full ? '100%' : 'auto',
        opacity: disabled ? 0.5 : 1,
        transform: pressed ? 'scale(0.962)' : 'scale(1)',
        boxShadow: pressed
          ? `0 0 32px ${col.glow}, inset 0 0 24px ${col.glow}`
          : `0 0 12px ${col.glow}33`,
        transition: 'all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)',
        ...extraStyle,
      }}
    >
      {rippling && (
        <span
          style={{
            position: 'absolute',
            inset: 0,
            background: `${col.border}25`,
            animation: 'rippleOut 0.5s ease-out forwards',
            borderRadius: 'inherit',
            pointerEvents: 'none',
          }}
        />
      )}
      {children}
    </button>
  );
}
