import React, { useState } from 'react';
import { C, LEADERBOARD, CLANS } from '../constants';
import { useGame } from '../context/GameContext';

export default function LeaderboardScreen() {
  const { score, setScreen } = useGame();
  const [tab, setTab]         = useState('Global');
  const [expanded, setExpanded] = useState(null);

  const board = LEADERBOARD
    .map(u => (u.isUser ? { ...u, score } : u))
    .sort((a, b) => b.score - a.score)
    .map((u, i) => ({ ...u, rank: i + 1 }));

  const topScore = board[0]?.score || 91;

  const rankMedal = (r) => {
    if (r === 1) return '🥇';
    if (r === 2) return '🥈';
    if (r === 3) return '🥉';
    return null;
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
          LEADERBOARD
        </div>
        <div
          style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            color: C.success,
            fontFamily: C.fontDisplay,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: C.success,
              animation: 'heartbeat 1.4s ease-in-out infinite',
            }}
          />
          LIVE
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          background: C.surfaceHigh,
          borderRadius: 14,
          padding: 3,
          marginBottom: 18,
          border: `1px solid ${C.border}`,
          flexShrink: 0,
        }}
      >
        {['Global', 'Friends', 'Clan'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              background: tab === t ? C.primary : 'none',
              border: 'none',
              borderRadius: 11,
              padding: '9px 0',
              color: tab === t ? C.bg : C.muted,
              fontFamily: C.fontDisplay,
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
              transition: 'all 0.22s',
              boxShadow: tab === t ? `0 0 14px ${C.primary}55` : 'none',
            }}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {tab === 'Clan'
          ? CLANS.map(c => (
              <div
                key={c.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 16px',
                  borderRadius: 16,
                  marginBottom: 9,
                  background: c.mine ? C.primaryDim : C.surfaceHigh,
                  border: `1px solid ${c.mine ? `${C.primary}44` : C.border}`,
                  boxShadow: c.mine ? `0 0 18px ${C.primary}12` : 'none',
                }}
              >
                <div style={{ fontSize: 20 }}>
                  {['🥇', '🥈', '🥉'][c.rank - 1]}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      color: c.mine ? C.primary : C.white,
                      fontFamily: C.fontDisplay,
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    {c.name} {c.mine && '· You'}
                  </div>
                  <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginTop: 2 }}>
                    {c.members} members
                  </div>
                </div>
                <div
                  style={{
                    color: c.mine ? C.primary : C.white,
                    fontFamily: C.fontDisplay,
                    fontWeight: 800,
                    fontSize: 20,
                  }}
                >
                  {c.score}
                </div>
              </div>
            ))
          : board.map(u => (
              <div key={u.id}>
                <div
                  onClick={() => setExpanded(expanded === u.id ? null : u.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 14px',
                    borderRadius: 16,
                    marginBottom: expanded === u.id ? 0 : 8,
                    background: u.isUser ? C.primaryDim : C.surfaceHigh,
                    border: `1px solid ${u.isUser ? `${C.primary}55` : C.border}`,
                    cursor: 'pointer',
                    boxShadow: u.isUser ? `0 0 18px ${C.primary}14` : 'none',
                    transition: 'all 0.2s',
                    borderRadius: expanded === u.id ? '16px 16px 0 0' : 16,
                  }}
                >
                  {/* Rank */}
                  <div
                    style={{
                      width: 26,
                      textAlign: 'center',
                      fontFamily: C.fontDisplay,
                      fontWeight: 800,
                      fontSize: rankMedal(u.rank) ? 20 : 13,
                      color: u.rank <= 3
                        ? [C.gold, '#C0C0C0', '#CD7F32'][u.rank - 1]
                        : C.muted,
                      flexShrink: 0,
                    }}
                  >
                    {rankMedal(u.rank) || u.rank}
                  </div>

                  {/* Avatar */}
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: u.isUser ? `${C.primary}22` : C.surface,
                      border: `1.5px solid ${u.isUser ? C.primary : C.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                      boxShadow: u.isUser ? `0 0 12px ${C.primary}33` : 'none',
                    }}
                  >
                    {u.avatar}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        color: u.isUser ? C.primary : C.white,
                        fontFamily: C.fontDisplay,
                        fontWeight: u.isUser ? 800 : 600,
                        fontSize: 14,
                      }}
                    >
                      {u.isUser ? 'You' : u.name}
                    </div>
                    <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 11, marginTop: 2 }}>
                      {u.clan} · {u.streak}d 🔥
                    </div>
                  </div>

                  {/* Score */}
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div
                      style={{
                        color: u.isUser ? C.primary : C.white,
                        fontFamily: C.fontDisplay,
                        fontWeight: 800,
                        fontSize: 20,
                        textShadow: u.isUser ? `0 0 10px ${C.primary}55` : 'none',
                      }}
                    >
                      {u.score}
                    </div>
                    <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 10 }}>
                      {u.xp.toLocaleString()} XP
                    </div>
                  </div>
                </div>

                {/* Expanded row */}
                {expanded === u.id && (
                  <div
                    style={{
                      margin: '0 0 8px',
                      padding: '10px 16px',
                      borderRadius: '0 0 16px 16px',
                      background: C.surface,
                      border: `1px solid ${u.isUser ? `${C.primary}33` : C.border}`,
                      borderTop: 'none',
                      display: 'flex',
                      gap: 20,
                    }}
                  >
                    {[
                      { l: 'Streak', v: `${u.streak}d` },
                      { l: 'XP',    v: u.xp.toLocaleString() },
                      { l: 'Clan',  v: u.clan },
                    ].map(({ l, v }) => (
                      <div key={l}>
                        <div style={{ color: C.muted, fontFamily: C.fontBody, fontSize: 10 }}>{l}</div>
                        <div
                          style={{
                            color: C.white,
                            fontFamily: C.fontDisplay,
                            fontWeight: 700,
                            fontSize: 13,
                            marginTop: 2,
                          }}
                        >
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '11px 16px',
          borderRadius: 14,
          marginTop: 8,
          marginBottom: 4,
          flexShrink: 0,
          background: C.primaryDim,
          border: `1px solid ${C.primaryGlow}`,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span style={{ fontSize: 14 }}>⚡</span>
        <span style={{ color: C.mutedLight, fontFamily: C.fontBody, fontSize: 12 }}>
          You're{' '}
          <span style={{ color: C.primary, fontWeight: 700 }}>
            {Math.max(0, topScore - score)} pts
          </span>{' '}
          behind top 10% · Drink{' '}
          <span style={{ color: C.white, fontWeight: 700 }}>3 glasses</span> to move up
        </span>
      </div>
    </div>
  );
}
