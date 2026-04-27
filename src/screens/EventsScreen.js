import React, { useState, useEffect } from 'react';
import { C, EVENTS } from '../constants';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';

function useCountdown(initial) {
  const [secs, setSecs] = useState(initial);
  useEffect(() => {
    const t = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function EventCard({ event, onJoin }) {
  const liveTimer = useCountdown(
    event.id === 1 ? 12 * 3600 + 45 * 60 + 12
    : event.id === 3 ? 45 * 60
    : null
  );

  const variantColors = {
    danger:  { color: C.danger,  bg: C.dangerDim  },
    success: { color: C.success, bg: C.successDim },
    ghost:   { color: C.muted,   bg: 'transparent'},
  };
  const vc = variantColors[event.ctaVariant] || variantColors.ghost;

  return (
    <div
      style={{
        padding: '18px 16px',
        borderRadius: 20,
        marginBottom: 14,
        background: C.surfaceHigh,
        border: `1px solid ${event.active ? C.border : C.border}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: `radial-gradient(circle, ${vc.color}12 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: `${vc.color}18`,
              border: `1px solid ${vc.color}33`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              flexShrink: 0,
            }}
          >
            {event.icon}
          </div>
          <div>
            <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 700, fontSize: 15 }}>
              {event.name}
            </div>
            <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 12, marginTop: 2 }}>
              {event.desc}
            </div>
          </div>
        </div>

        {/* Timer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            background: `${C.danger}14`,
            border: `1px solid ${C.danger}33`,
            borderRadius: 8,
            padding: '4px 8px',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 10 }}>⏱</span>
          <span style={{ color: C.danger, fontFamily: C.fontDisplay, fontSize: 11, fontWeight: 700 }}>
            {liveTimer !== null ? liveTimer : event.timer}
          </span>
        </div>
      </div>

      {/* Bonus row */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '5px 10px',
          borderRadius: 8,
          background: `${vc.color}12`,
          border: `1px solid ${vc.color}22`,
          marginBottom: 14,
        }}
      >
        <span style={{ color: vc.color, fontFamily: C.fontDisplay, fontSize: 11, fontWeight: 700 }}>
          ⚡ {event.bonus}
        </span>
      </div>

      {/* CTA */}
      <button
        onClick={() => onJoin(event)}
        disabled={!event.active}
        style={{
          background: event.active ? `${vc.color}22` : C.surface,
          border: `1.5px solid ${event.active ? vc.color : C.border}`,
          color: event.active ? vc.color : C.muted,
          borderRadius: 12,
          padding: '10px 20px',
          fontFamily: C.fontDisplay,
          fontWeight: 700,
          fontSize: 13,
          cursor: event.active ? 'pointer' : 'not-allowed',
          transition: 'all 0.2s',
          opacity: event.active ? 1 : 0.5,
        }}
      >
        {event.cta}
      </button>
    </div>
  );
}

export default function EventsScreen() {
  const { setScreen, addToast, drink } = useGame();

  const handleJoin = (event) => {
    if (event.id === 1) {
      drink(250);
      addToast('Heatwave Rush joined! 2X XP active ☀️', 'success');
    } else if (event.id === 3) {
      drink(250);
      addToast('Time Attack started! ⚡ Go go go!', 'info');
    } else {
      addToast('Clan War details loaded ⚔️', 'info');
      setScreen('clan');
    }
  };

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
          EVENTS
        </div>
        <div
          style={{
            marginLeft: 'auto',
            background: `${C.gold}18`,
            border: `1px solid ${C.gold}44`,
            borderRadius: 8,
            padding: '4px 10px',
            color: C.gold,
            fontFamily: C.fontDisplay,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {EVENTS.filter(e => e.active).length} ACTIVE
        </div>
      </div>

      {/* Active promo banner */}
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 16,
          background: `${C.gold}12`,
          border: `1px solid ${C.gold}33`,
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 22 }}>🔥</span>
        <div>
          <div style={{ color: C.gold, fontFamily: C.fontDisplay, fontWeight: 700, fontSize: 13 }}>
            Weekend Warrior Event Running
          </div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 12, marginTop: 2 }}>
            Earn 2X clan points all weekend
          </div>
        </div>
      </div>

      {/* Event list */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {EVENTS.map(event => (
          <EventCard key={event.id} event={event} onJoin={handleJoin} />
        ))}
      </div>
    </div>
  );
}
