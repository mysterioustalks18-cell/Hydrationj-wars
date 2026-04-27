import React from 'react';
import { C, NAV_TABS } from '../constants';
import { useGame } from '../context/GameContext';

export default function BottomNav() {
  const { screen, setScreen } = useGame();

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        background: C.surface,
        borderTop: `1px solid ${C.border}`,
        display: 'flex',
        padding: '10px 0 env(safe-area-inset-bottom, 20px)',
        paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
        zIndex: 50,
      }}
    >
      {NAV_TABS.map(tab => {
        const active = screen === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setScreen(tab.id)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '4px 0',
              position: 'relative',
              color: active ? C.primary : C.muted,
              transition: 'color 0.2s',
            }}
          >
            <span
              style={{
                fontSize: 16,
                lineHeight: 1,
                filter: active ? `drop-shadow(0 0 8px ${C.primary})` : 'none',
                transition: 'filter 0.25s',
                transform: active ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              {tab.icon}
            </span>
            <span
              style={{
                fontSize: 8,
                fontFamily: C.fontDisplay,
                fontWeight: 700,
                letterSpacing: 0.6,
              }}
            >
              {tab.label}
            </span>
            {active && (
              <div
                style={{
                  position: 'absolute',
                  bottom: -10,
                  width: 22,
                  height: 2.5,
                  background: C.primary,
                  borderRadius: 2,
                  boxShadow: `0 0 10px ${C.primary}`,
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
