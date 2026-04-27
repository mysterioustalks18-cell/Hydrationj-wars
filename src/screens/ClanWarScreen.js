import React, { useState, useEffect } from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';

const CLAN_MEMBERS = [
  { name: 'Arjun', avatar: '🔱', baseContrib: 91 },
  { name: 'Sneha', avatar: '⚡', baseContrib: 88 },
  { name: 'Dev',   avatar: '⚔️', baseContrib: 58 },
];

export default function ClanWarScreen() {
  const { score, clanScore, setClanScore, drinkForClan, setScreen } = useGame();
  const [enemy, setEnemy]     = useState(287);
  const [pulse, setPulse]     = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setEnemy(s => Math.min(400, s + (Math.random() > 0.58 ? Math.floor(Math.random() * 3) + 1 : 0)));
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const ahead  = clanScore - enemy;
  const total  = clanScore + enemy;
  const myPct  = Math.round((clanScore / total) * 100);

  const handleDrink = () => {
    setPulse(true);
    setTimeout(() => setPulse(false), 600);
    drinkForClan(300);
  };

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
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <button
          onClick={() => setScreen('home')}
          style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer' }}
        >
          ←
        </button>
        <div>
          <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 18 }}>
            CLAN WAR
          </div>
          <div style={{ color: C.danger, fontFamily: C.fontBody, fontSize: 11, fontWeight: 600, marginTop: 1 }}>
            ⏱ Ends in 2h 14m
          </div>
        </div>
        <div
          style={{
            marginLeft: 'auto',
            background: C.successDim,
            border: `1px solid ${C.success}44`,
            borderRadius: 9,
            padding: '5px 11px',
            color: C.success,
            fontFamily: C.fontDisplay,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {ahead >= 0 ? 'WINNING' : 'LOSING'}
        </div>
      </div>

      {/* VS */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        {/* AquaForce */}
        <div
          style={{
            flex: 1,
            padding: '20px 14px',
            borderRadius: 20,
            textAlign: 'center',
            background: pulse ? `${C.primary}18` : C.primaryDim,
            border: `1.5px solid ${C.primary}${pulse ? 'AA' : '44'}`,
            boxShadow: pulse ? `0 0 40px ${C.primary}44` : `0 0 16px ${C.primary}14`,
            transition: 'all 0.4s',
          }}
        >
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginBottom: 7 }}>AQUAFORCE</div>
          <div
            style={{
              color: C.primary,
              fontSize: 40,
              fontWeight: 800,
              fontFamily: C.fontDisplay,
              textShadow: `0 0 24px ${C.primary}`,
              transition: 'all 0.3s',
            }}
          >
            {clanScore}
          </div>
          <div style={{ color: C.success, fontFamily: C.fontBody, fontSize: 11, marginTop: 7 }}>
            Your clan ✓
          </div>
        </div>

        {/* Gap */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 6,
            minWidth: 44,
          }}
        >
          <div style={{ color: C.muted, fontFamily: C.fontDisplay, fontSize: 11, fontWeight: 700 }}>VS</div>
          <div
            style={{
              color: ahead >= 0 ? C.success : C.danger,
              fontFamily: C.fontDisplay,
              fontSize: 12,
              fontWeight: 800,
              padding: '4px 8px',
              borderRadius: 9,
              background: ahead >= 0 ? C.successDim : C.dangerDim,
              border: `1px solid ${ahead >= 0 ? C.success : C.danger}44`,
            }}
          >
            {ahead >= 0 ? `+${ahead}` : ahead}
          </div>
        </div>

        {/* HydroKings */}
        <div
          style={{
            flex: 1,
            padding: '20px 14px',
            borderRadius: 20,
            textAlign: 'center',
            background: C.surfaceHigh,
            border: `1px solid ${C.border}`,
          }}
        >
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginBottom: 7 }}>HYDROKINGS</div>
          <div
            style={{
              color: C.white,
              fontSize: 40,
              fontWeight: 800,
              fontFamily: C.fontDisplay,
            }}
          >
            {enemy}
          </div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginTop: 7 }}>
            Rivals
          </div>
        </div>
      </div>

      {/* Live bar */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ height: 9, background: C.border, borderRadius: 5, overflow: 'hidden', position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${myPct}%`,
              background: `linear-gradient(90deg, ${C.primary}, ${C.success})`,
              borderRadius: 5,
              transition: 'width 0.7s cubic-bezier(0.34,1.56,0.64,1)',
              boxShadow: `0 0 14px ${C.primary}`,
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7 }}>
          <span style={{ color: C.primary, fontFamily: C.fontDisplay, fontSize: 11, fontWeight: 700 }}>
            AquaForce {myPct}%
          </span>
          <span style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11 }}>
            HydroKings {100 - myPct}%
          </span>
        </div>
      </div>

      {/* Members */}
      <div style={{ marginBottom: 18 }}>
        <div
          style={{
            color: C.muted,
            fontFamily: C.fontDisplay,
            fontSize: 10,
            letterSpacing: 1.5,
            marginBottom: 12,
          }}
        >
          YOUR CLAN MEMBERS
        </div>

        {/* You */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 8,
            padding: '11px 14px',
            borderRadius: 14,
            background: C.primaryDim,
            border: `1px solid ${C.primary}44`,
          }}
        >
          <span style={{ fontSize: 20 }}>💧</span>
          <div style={{ flex: 1, color: C.primary, fontFamily: C.fontDisplay, fontWeight: 700, fontSize: 14 }}>
            You
          </div>
          <div style={{ color: C.primary, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 16 }}>
            {score}
          </div>
        </div>

        {CLAN_MEMBERS.map(u => (
          <div
            key={u.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 8,
              padding: '11px 14px',
              borderRadius: 14,
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
            }}
          >
            <span style={{ fontSize: 20 }}>{u.avatar}</span>
            <div style={{ flex: 1, color: C.white, fontFamily: C.fontBody, fontWeight: 500, fontSize: 14 }}>
              {u.name}
            </div>
            <div style={{ color: C.mutedLight, fontFamily: C.fontDisplay, fontWeight: 700, fontSize: 16 }}>
              {u.baseContrib}
            </div>
          </div>
        ))}
      </div>

      <Button variant="success" onClick={handleDrink}>
        ⚔️ DRINK FOR THE CLAN (+5)
      </Button>

      <div
        style={{
          marginTop: 12,
          padding: '10px 14px',
          borderRadius: 12,
          background: C.dangerDim,
          border: `1px solid ${C.danger}22`,
          textAlign: 'center',
        }}
      >
        <span style={{ color: C.danger, fontFamily: C.fontBody, fontSize: 12 }}>
          ⚠ HydroKings gaining ground · Drink to widen the lead
        </span>
      </div>
    </div>
  );
}
