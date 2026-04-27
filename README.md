# 💧 Hydration Wars

> **Drink Water. Level Up.** — A premium gamified hydration tracker built for daily habit formation, social competition, and retention.

---

## 🚀 Quick Start

```bash
cd hydration-wars
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build

```bash
npm run build
```

Outputs a production-ready static build in `./build/`. Deploy to Vercel, Netlify, Firebase Hosting, or any static host.

---

## 🏗 Project Structure

```
src/
├── App.js                    # Root router + desktop shell
├── index.js                  # React entry point
├── index.css                 # Global styles + keyframe animations
├── constants.js              # Design tokens, data, config
│
├── context/
│   └── GameContext.js        # Global state (score, XP, streak, toasts)
│
├── components/
│   ├── GlowRing.js           # Animated SVG progress ring
│   ├── Button.js             # Pressable CTA with ripple + glow
│   ├── XPBar.js              # Animated XP progress bar
│   ├── BottomNav.js          # 5-tab navigation
│   ├── Toast.js              # Auto-dismiss notifications
│   ├── Ticker.js             # Live activity feed strip
│   └── RankUpOverlay.js      # Full-screen rank-up celebration
│
└── screens/
    ├── Onboarding.js         # 3-step onboarding flow
    ├── HomeScreen.js         # Core score + drink actions
    ├── BattleScreen.js       # 1v1 real-time battle
    ├── AvatarScreen.js       # Hydration avatar + stats
    ├── CoachScreen.js        # AI coach with rotating messages
    ├── LeaderboardScreen.js  # Global / friends / clan rankings
    ├── StreakScreen.js        # Streak calendar + shield
    ├── ProgressScreen.js     # Charts (day/week/month)
    ├── ClanWarScreen.js      # Clan vs clan live battle
    ├── AchievementsScreen.js # Achievement system with rarities
    ├── EventsScreen.js       # Live events (Heatwave Rush etc.)
    └── ProfileScreen.js      # User profile + share
```

---

## 🎮 Core Mechanics

### Hydration Score (0–100)
- Increases when user logs water: +2 (250ml), +3 (500ml), +5 (1L)
- Decays gradually over time (-0.1 every 20s in dev, every ~3h real-world)
- Drives rank position on leaderboard

### XP System
- Earned per drink: +40 (250ml), +70 (500ml), +120 (1L)
- Powers level progression (Level 12 → 13)

### Streak System
- Day completion = streak maintained
- Streak shield protects against 1 miss per day
- Best streak tracked globally

### Clan Wars
- Clan score = sum of member scores
- Real-time opponent score drift creates urgency
- "Drink for Clan" contributes +5 clan points

---

## 🎨 Design System

| Token       | Value     |
|-------------|-----------|
| Background  | `#070709` |
| Surface     | `#0F0F12` |
| Primary     | `#00D1FF` |
| Danger      | `#FF3B3B` |
| Success     | `#22FF88` |
| Gold        | `#FFD700` |
| Font Display| Syne      |
| Font Body   | DM Sans   |

---

## 📱 Deploy as PWA

The app is already configured as a PWA (`manifest.json`). On iOS:
1. Open in Safari
2. Tap Share → Add to Home Screen
3. Launches fullscreen with no browser chrome

---

## 🔌 Backend Integration (Next Steps)

To make this production-ready with real users:

1. **Auth**: Firebase Auth / Supabase Auth
2. **Database**: Firestore / Supabase Postgres
3. **Real-time**: Firestore listeners / Supabase Realtime for live leaderboard
4. **Push Notifications**: Firebase Cloud Messaging
5. **Score Decay**: Cloud Functions / Edge Functions running on cron

### Recommended schema:
```
users/
  { uid, displayName, score, xp, streak, clanId, lastDrinkAt }

drinks/
  { uid, ml, timestamp, scoreGain, xpGain }

clans/
  { id, name, score, memberIds }
```

---

## 📊 Retention Mechanics Built In

| Mechanic        | Implementation                            |
|-----------------|-------------------------------------------|
| Score decay     | Creates urgency to return                 |
| Battle timer    | Countdown creates daily check-in habit    |
| Clan War        | Social obligation — don't let clan down   |
| Rank-up overlay | Dopamine reward for improvement           |
| Live ticker     | Makes world feel alive (FOMO)             |
| Toast system    | Instant feedback on every action          |
| Streak shield   | Reduces quit-anxiety from missing a day   |
| WhatsApp share  | Viral growth loop via profile sharing     |

---

## 📄 License

MIT — Build anything.
