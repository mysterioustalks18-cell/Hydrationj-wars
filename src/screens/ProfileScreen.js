import React, { useState } from 'react';
import { C } from '../constants';
import { useGame } from '../context/GameContext';
import XPBar from '../components/XPBar';
import Button from '../components/Button';

const MENU_ITEMS = [
  { icon: '📊', label: 'Stats & Insights',  sub: 'View detailed analytics'   },
  { icon: '📜', label: 'History',            sub: 'Past 30 days of activity'  },
  { icon: '🔔', label: 'Reminders',          sub: '3 active reminders'        },
  { icon: '⚔️', label: 'Clan Settings',      sub: 'AquaForce · 4 members'    },
  { icon: '🔗', label: 'Share Profile',      sub: 'Challenge friends'          },
  { icon: '⚙️', label: 'App Settings',       sub: 'Notifications, theme'      },
];

export default function ProfileScreen() {
  const { score, xp, streak, setScreen, addToast } = useGame();
  const [editing, setEditing] = useState(false);

  const handleShare = () => {
    const text = `I'm ranked #3 globally with a score of ${score} on Hydration Wars! 💧 Can you beat me? Join AquaForce → https://hydrationwars.app`;
    if (navigator.share) {
      navigator.share({ title: 'Hydration Wars', text });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      addToast('Profile link copied! Share on WhatsApp 🔗', 'success');
    } else {
      addToast('Share: Score ' + score + ' · AquaForce #3 globally', 'info');
    }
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <button
          onClick={() => setScreen('home')}
          style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer' }}
        >
          ←
        </button>
        <button
          onClick={() => setEditing(!editing)}
          style={{
            background: editing ? C.primaryDim : 'none',
            border: `1px solid ${editing ? C.primary : C.border}`,
            color: editing ? C.primary : C.muted,
            borderRadius: 8,
            padding: '5px 12px',
            fontFamily: C.fontDisplay,
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {editing ? 'Done' : '✏️ Edit'}
        </button>
      </div>

      {/* Avatar + Name */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: 22,
        }}
      >
        <div
          style={{
            position: 'relative',
            marginBottom: 14,
          }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: '50%',
              background: C.primaryDim,
              border: `2.5px solid ${C.primary}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
              boxShadow: `0 0 36px ${C.primary}44`,
              animation: 'glowPulse 3s ease-in-out infinite',
            }}
          >
            💧
          </div>
          {editing && (
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: C.primary,
                color: C.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              📷
            </div>
          )}
        </div>

        <div
          style={{
            color: C.white,
            fontFamily: C.fontDisplay,
            fontWeight: 800,
            fontSize: 24,
            marginBottom: 4,
          }}
        >
          Hydro Warrior
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              color: C.primary,
              fontFamily: C.fontBody,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            AquaForce
          </span>
          <span style={{ color: C.border }}>·</span>
          <span
            style={{
              color: C.mutedLight,
              fontFamily: C.fontBody,
              fontSize: 13,
            }}
          >
            Level 12
          </span>
        </div>

        {/* XP bar */}
        <div style={{ width: '88%', marginTop: 14 }}>
          <XPBar xp={xp} max={3200} label="Level 12 → 13" />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        {[
          { label: 'Score',  val: score,    color: C.primary  },
          { label: 'Streak', val: `${streak}d`, color: C.success },
          { label: 'Rank',   val: '#4821',  color: C.mutedLight },
        ].map(({ label, val, color }) => (
          <div
            key={label}
            style={{
              flex: 1,
              padding: '14px 8px',
              borderRadius: 16,
              textAlign: 'center',
              background: C.surfaceHigh,
              border: `1px solid ${C.border}`,
            }}
          >
            <div
              style={{
                color,
                fontFamily: C.fontDisplay,
                fontWeight: 800,
                fontSize: 22,
                textShadow: `0 0 12px ${color}44`,
              }}
            >
              {val}
            </div>
            <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 10, marginTop: 5 }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Share card */}
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 16,
          background: `${C.primary}08`,
          border: `1px solid ${C.primary}33`,
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ color: C.white, fontFamily: C.fontDisplay, fontWeight: 700, fontSize: 14 }}>
            Challenge Friends
          </div>
          <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 12, marginTop: 2 }}>
            Share your rank on WhatsApp
          </div>
        </div>
        <button
          onClick={handleShare}
          style={{
            background: C.primaryDim,
            border: `1.5px solid ${C.primary}`,
            color: C.primary,
            borderRadius: 12,
            padding: '8px 16px',
            fontFamily: C.fontDisplay,
            fontWeight: 700,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          Share 🔗
        </button>
      </div>

      {/* Menu */}
      {MENU_ITEMS.map(({ icon, label, sub }) => (
        <button
          key={label}
          onClick={() => {
            if (label === 'Share Profile') {
              handleShare();
            } else if (label === 'Clan Settings') {
              setScreen('clan');
            } else {
              addToast(`${label} coming soon`, 'info');
            }
          }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 16px',
            background: C.surfaceHigh,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            marginBottom: 8,
            cursor: 'pointer',
            width: '100%',
            transition: 'all 0.2s',
          }}
        >
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span style={{ fontSize: 18, width: 22, textAlign: 'center' }}>{icon}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: C.white, fontFamily: C.fontBody, fontSize: 14 }}>{label}</div>
              <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginTop: 2 }}>{sub}</div>
            </div>
          </div>
          <span style={{ color: C.muted, fontSize: 18 }}>›</span>
        </button>
      ))}

      <div style={{ height: 16 }} />
    </div>
  );
}
