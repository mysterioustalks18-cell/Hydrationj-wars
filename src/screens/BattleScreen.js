import React, { useState, useEffect } from 'react';
import { C } from '../constants';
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
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function BattleScreen() {
  const { score, drink, addToast, setScreen } = useGame();
  const [oppScore, setOppScore] = useState(78);
  const timer = useCountdown(8 * 3600 + 24 * 60 + 15);
  const losing = score < oppScore;
  const diff = Math.abs(score - oppScore);

  useEffect(() => {
    const t = setInterval(() => {
      setOppScore(s => Math.min(100, s + (Math.random() > 0.72 ? 1 : 0)));
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const handleDrink = () => {
    drink(300);
    addToast(
      losing ? `Closing the gap! Keep going 💪` : `Lead extended! You're dominating 🔥`,
      losing ? 'info' : 'success'
    );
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
        <button
          onClick={() => setScreen('home')}
          style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer', lineHeight: 1 }}
        >
          ←
        </button>
        <div>
          <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 800, fontSize: 18 }}>
            DAILY BATTLE
          </div>
          <div style={{ color: C.danger, fontFamily: C.fontBody, fontSize: 11, fontWeight: 600, marginTop: 1 }}>
            ENDS {timer}
          </div>
        </div>
        <div
          style={{
            marginLeft: 'auto',
            background: C.dangerDim,
            border: `1px solid ${C.danger}44`,
            borderRadius: 8,
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: C.danger,
              animation: 'heartbeat 1s ease-in-out infinite',
            }}
          />
          <span style={{ color: C.danger, fontFamily: C.fontDisplay, fontSize: 11, fontWeight: 700 }}>LIVE</span>
        </div>
      </div>

      {/* VS Cards */}
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 10, marginBottom: 18 }}>
        {/* You */}
        <div
          style={{
            flex: 1,
            padding: '20px 14px',
            borderRadius: 20,
            textAlign: 'center',
            background: C.surfaceHigh,
            border: `1.5px solid ${losing ? C.border : C.primary}`,
            boxShadow: losing ? 'none' : `0 0 28px ${C.primary}22`,
            transition: 'all 0.4s',
          }}
        >
          <div style={{ fontSize: 34, marginBottom: 10 }}>💧</div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginBottom: 4 }}>YOU</div>
          <div
            style={{
              color: C.primary,
              fontSize: 44,
              fontWeight: 800,
              fontFamily: C.fontDisplay,
              lineHeight: 1,
              textShadow: `0 0 24px ${C.primary}`,
            }}
          >
            {score}
          </div>
          <div style={{ color: C.success, fontFamily: C.fontBody, fontSize: 11, fontWeight: 600, marginTop: 8 }}>
            14d streak 🔥
          </div>
        </div>

        {/* Middle */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            minWidth: 44,
          }}
        >
          <div style={{ color: C.muted, fontFamily: C.fontDisplay, fontSize: 12, fontWeight: 700 }}>VS</div>
          <div
            style={{
              color: losing ? C.danger : C.success,
              fontFamily: C.fontDisplay,
              fontSize: 11,
              fontWeight: 800,
              padding: '4px 8px',
              borderRadius: 8,
              background: losing ? C.dangerDim : C.successDim,
              border: `1px solid ${losing ? C.danger : C.success}44`,
            }}
          >
            {losing ? `−${diff}` : `+${diff}`}
          </div>
        </div>

        {/* Ravi */}
        <div
          style={{
            flex: 1,
            padding: '20px 14px',
            borderRadius: 20,
            textAlign: 'center',
            background: C.surfaceHigh,
            border: `1.5px solid ${losing ? C.danger : C.border}`,
            boxShadow: losing ? `0 0 28px ${C.danger}22` : 'none',
            transition: 'all 0.4s',
          }}
        >
          <div style={{ fontSize: 34, marginBottom: 10 }}>🔥</div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginBottom: 4 }}>RAVI</div>
          <div
            style={{
              color: losing ? C.danger : C.mutedLight,
              fontSize: 44,
              fontWeight: 800,
              fontFamily: C.fontDisplay,
              lineHeight: 1,
              textShadow: losing ? `0 0 24px ${C.danger}` : 'none',
              transition: 'all 0.4s',
            }}
          >
            {oppScore}
          </div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, fontWeight: 600, marginTop: 8 }}>
            12d streak 🔥
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div style={{ marginBottom: 18 }}>
        <div
          style={{
            height: 6,
            background: C.border,
            borderRadius: 3,
            marginBottom: 7,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${score}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${C.primary}, ${C.success})`,
              borderRadius: 3,
              transition: 'width 0.6s cubic-bezier(0.34,1.56,0.64,1)',
              boxShadow: `0 0 12px ${C.primary}`,
            }}
          />
        </div>
        <div
          style={{
            height: 6,
            background: C.border,
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${oppScore}%`,
              height: '100%',
              background: C.danger,
              borderRadius: 3,
              boxShadow: `0 0 12px ${C.danger}`,
              transition: 'width 0.6s',
            }}
          />
        </div>
      </div>

      {/* Status Banner */}
      <div
        style={{
          padding: '13px 18px',
          borderRadius: 16,
          marginBottom: 18,
          background: losing ? C.dangerDim : C.successDim,
          border: `1px solid ${losing ? C.danger : C.success}33`,
          textAlign: 'center',
          transition: 'all 0.4s',
        }}
      >
        <div
          style={{
            color: losing ? C.danger : C.success,
            fontFamily: C.fontDisplay,
            fontWeight: 800,
            fontSize: 15,
          }}
        >
          {losing
            ? `⚠ You're losing by ${diff} points`
            : `✓ You're winning by ${diff} points`}
        </div>
        <div
          style={{
            color: C.mutedLight,
            fontFamily: C.fontBody,
            fontSize: 12,
            marginTop: 4,
          }}
        >
          {losing
            ? 'Drink now to close the gap before time runs out'
            : 'Keep drinking to maintain your lead'}
        </div>
      </div>

      <Button
        variant={losing ? 'danger' : 'success'}
        onClick={handleDrink}
      >
        💧 DRINK NOW (+3)
      </Button>

      <button
        style={{
          background: 'none',
          border: 'none',
          color: C.muted,
          fontFamily: C.fontBody,
          fontSize: 13,
          cursor: 'pointer',
          marginTop: 14,
          textAlign: 'center',
          width: '100%',
        }}
        onClick={() => setScreen('home')}
      >
        Skip for now
      </button>
    </div>
  );
}
