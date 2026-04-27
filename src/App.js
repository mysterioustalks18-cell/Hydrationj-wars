import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { C, EXTRA_TABS } from './constants';

// Screens
import Onboarding       from './screens/Onboarding';
import HomeScreen       from './screens/HomeScreen';
import BattleScreen     from './screens/BattleScreen';
import AvatarScreen     from './screens/AvatarScreen';
import CoachScreen      from './screens/CoachScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';
import StreakScreen      from './screens/StreakScreen';
import ProgressScreen   from './screens/ProgressScreen';
import ClanWarScreen    from './screens/ClanWarScreen';
import AchievementsScreen from './screens/AchievementsScreen';
import EventsScreen     from './screens/EventsScreen';
import ProfileScreen    from './screens/ProfileScreen';

// Components
import BottomNav        from './components/BottomNav';
import ToastContainer   from './components/Toast';
import RankUpOverlay    from './components/RankUpOverlay';
import Ticker           from './components/Ticker';

const NAV_SCREENS = {
  home:   HomeScreen,
  battle: BattleScreen,
  avatar: AvatarScreen,
  coach:  CoachScreen,
  rank:   LeaderboardScreen,
};

const EXTRA_SCREENS = {
  streak:       StreakScreen,
  progress:     ProgressScreen,
  clan:         ClanWarScreen,
  achievements: AchievementsScreen,
  events:       EventsScreen,
  profile:      ProfileScreen,
};

function AppInner() {
  const { onboarded, screen, setScreen } = useGame();

  const isExtra = !!EXTRA_SCREENS[screen];
  const isNav   = !!NAV_SCREENS[screen];

  const ScreenComponent =
    EXTRA_SCREENS[screen] ||
    NAV_SCREENS[screen] ||
    HomeScreen;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: C.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Island placeholder */}
      <div
        style={{
          flexShrink: 0,
          height: 'env(safe-area-inset-top, 0px)',
          background: C.bg,
        }}
      />

      {/* Status bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '10px 24px 0',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            color: C.white,
            fontFamily: C.fontDisplay,
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          9:41
        </span>
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          <span style={{ color: C.white, fontSize: 11 }}>▲▲▲</span>
          <span style={{ color: C.white, fontSize: 10 }}>WiFi</span>
          <span style={{ color: C.white, fontSize: 12 }}>🔋</span>
        </div>
      </div>

      {/* Live ticker — only when onboarded */}
      {onboarded && <Ticker />}

      {/* Toast layer */}
      <ToastContainer />

      {/* Rank-up overlay */}
      <RankUpOverlay />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {!onboarded ? (
          <Onboarding />
        ) : (
          <ScreenComponent />
        )}
      </div>

      {/* Bottom nav — only for main nav screens */}
      {onboarded && isNav && (
        <>
          <BottomNav />
          <div style={{ height: 80, flexShrink: 0 }} />
        </>
      )}
    </div>
  );
}

// Desktop wrapper — shows phone shell on desktop, full screen on mobile
function DesktopWrapper() {
  const isMobile = window.innerWidth <= 430;

  if (isMobile) {
    return (
      <div style={{ width: '100%', height: '100vh' }}>
        <AppInner />
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#030305',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        fontFamily: C.fontBody,
      }}
    >
      {/* Brand above phone */}
      <div style={{ marginBottom: 20, textAlign: 'center' }}>
        <div
          style={{
            color: C.primary,
            fontFamily: C.fontDisplay,
            fontWeight: 800,
            fontSize: 13,
            letterSpacing: 4,
            marginBottom: 3,
            textShadow: `0 0 20px ${C.primary}`,
          }}
        >
          HYDRATION WARS
        </div>
        <div style={{ color: C.muted, fontSize: 10, letterSpacing: 2.5, fontFamily: C.fontBody }}>
          DRINK WATER. LEVEL UP.
        </div>
      </div>

      {/* Phone shell */}
      <div
        style={{
          width: 390,
          height: 844,
          background: C.bg,
          borderRadius: 52,
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: `
            0 0 0 1px #1a1a24,
            0 0 0 2px #111114,
            0 60px 160px rgba(0,0,0,0.85),
            0 0 100px ${C.primary}08
          `,
        }}
      >
        {/* Dynamic island notch */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 124,
            height: 36,
            background: '#000',
            borderRadius: 22,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: '#1a1a1a',
              border: '1px solid #2a2a2a',
            }}
          />
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#111',
            }}
          />
        </div>

        {/* Top safe area */}
        <div style={{ height: 52, flexShrink: 0 }} />

        {/* App content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <AppInner />
        </div>
      </div>

      {/* Extra screen nav pills */}
      <ExtraNav />

      <div style={{ marginTop: 14, color: C.muted, fontSize: 10, letterSpacing: 2, fontFamily: C.fontBody }}>
        TAP ANY BUTTON TO INTERACT
      </div>
    </div>
  );
}

function ExtraNav() {
  const { screen, setScreen, onboarded } = useGame();
  if (!onboarded) return null;

  return (
    <div
      style={{
        marginTop: 18,
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 430,
      }}
    >
      {EXTRA_TABS.map(tab => {
        const active = screen === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setScreen(active ? 'home' : tab.id)}
            style={{
              background: active ? `${C.primary}14` : '#0F0F12',
              border: `1px solid ${active ? C.primary : '#1E1E26'}`,
              color: active ? C.primary : C.muted,
              borderRadius: 20,
              padding: '6px 14px',
              fontFamily: C.fontDisplay,
              fontWeight: 700,
              fontSize: 12,
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: active ? `0 0 14px ${C.primary}22` : 'none',
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <DesktopWrapper />
    </GameProvider>
  );
}
