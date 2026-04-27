// ── Design Tokens ──────────────────────────────────────────────────────────
export const C = {
  bg:           '#070709',
  surface:      '#0F0F12',
  surfaceHigh:  '#16161A',
  surfaceMid:   '#121215',
  border:       '#1E1E26',
  borderLight:  '#252530',
  primary:      '#00D1FF',
  primaryDim:   'rgba(0,209,255,0.08)',
  primaryGlow:  'rgba(0,209,255,0.27)',
  danger:       '#FF3B3B',
  dangerDim:    'rgba(255,59,59,0.08)',
  success:      '#22FF88',
  successDim:   'rgba(34,255,136,0.08)',
  gold:         '#FFD700',
  purple:       '#A855F7',
  white:        '#FFFFFF',
  muted:        '#5A5A6E',
  mutedLight:   '#8A8A9E',
  fontDisplay:  "'Syne', sans-serif",
  fontBody:     "'DM Sans', sans-serif",
};

// ── Leaderboard Data ────────────────────────────────────────────────────────
export const LEADERBOARD = [
  { id:1,  name:'Arjun',  score:91, streak:22, xp:4820, avatar:'🔱', clan:'AquaForce'  },
  { id:2,  name:'Sneha',  score:88, streak:18, xp:4210, avatar:'⚡', clan:'AquaForce'  },
  { id:3,  name:'You',    score:72, streak:14, xp:2760, avatar:'💧', clan:'AquaForce',  isUser:true },
  { id:4,  name:'Ravi',   score:70, streak:12, xp:2580, avatar:'🔥', clan:'HydroKings' },
  { id:5,  name:'Kabir',  score:68, streak:9,  xp:2200, avatar:'🌊', clan:'HydroKings' },
  { id:6,  name:'Pooja',  score:64, streak:7,  xp:1900, avatar:'✨', clan:'RainMakers' },
  { id:7,  name:'Ananya', score:60, streak:5,  xp:1600, avatar:'🌙', clan:'RainMakers' },
  { id:8,  name:'Dev',    score:58, streak:4,  xp:1400, avatar:'⚔️', clan:'AquaForce'  },
  { id:9,  name:'Priya',  score:54, streak:3,  xp:1100, avatar:'🌸', clan:'HydroKings' },
  { id:10, name:'Rohan',  score:49, streak:2,  xp:900,  avatar:'🎯', clan:'RainMakers' },
];

export const CLANS = [
  { name:'AquaForce',  score:312, members:4, rank:1, mine:true  },
  { name:'HydroKings', score:287, members:3, rank:2, mine:false },
  { name:'RainMakers', score:241, members:3, rank:3, mine:false },
];

export const COACH_MESSAGES = [
  { text:"You've had coffee.\nStill no water.",   sub:"Let's fix that."           },
  { text:"You're slipping.",                      sub:"Ravi is closing the gap."  },
  { text:"2 glasses = top 20%",                   sub:"You're this close."        },
  { text:"AquaForce needs you.",                  sub:"Your clan is watching."    },
  { text:"Last drink: 3h ago.",                   sub:"Your score is decaying."   },
  { text:"Arjun just drank.\nSnacks don't count.",sub:"Stay in the game."         },
  { text:"Sneha hit 90.\nYou're at risk.",        sub:"One glass changes the rank."},
];

export const LIVE_ACTIVITY = [
  'Arjun drank 500ml 🔥',
  'Sneha hit 90 — moved to #1',
  'Ravi is closing in on you',
  'AquaForce leading Clan War 💪',
  'Kabir logged 1L — beast mode',
  'Clan War ends in 2h 14m ⚔️',
  'New event: Heatwave Rush ☀️',
  '2X XP active for next 30 min',
];

export const ACHIEVEMENTS = [
  { id:1, name:'First Step',      desc:'Drink water for the first time',  done:true,  icon:'💧', rarity:'Common',    prog:null  },
  { id:2, name:'Hydrated 7',      desc:'Stay consistent for 7 days',      done:true,  icon:'🔥', rarity:'Rare',      prog:null  },
  { id:3, name:'Hydration Beast', desc:'Reach a 20-day streak',           done:false, icon:'🛡️', rarity:'Epic',      prog:'15/20'  },
  { id:4, name:'Water Master',    desc:'Drink 100L total',                 done:false, icon:'⚔️', rarity:'Epic',      prog:'68/100' },
  { id:5, name:'Legend',          desc:'Reach top 1% globally',           done:false, icon:'👑', rarity:'Legendary', prog:'0/1'    },
];

export const EVENTS = [
  { id:1, name:'Heatwave Rush', desc:'Drink more, earn more!',   bonus:'2X XP for all drinks', timer:'12:45:12', cta:'Join Now', ctaVariant:'danger',  icon:'☀️', active:true  },
  { id:2, name:'Clan War',      desc:'Represent your clan',      bonus:'Win epic rewards',      timer:'2d 14h',   cta:'View',     ctaVariant:'ghost',   icon:'⚔️', active:true  },
  { id:3, name:'Time Attack',   desc:'1 glass in 45 seconds',    bonus:'Win 50 Coins',          timer:'00:45:00', cta:'Start',    ctaVariant:'success', icon:'⚡', active:false },
];

export const RARITY_COLORS = {
  Common:    C.mutedLight,
  Rare:      C.primary,
  Epic:      C.purple,
  Legendary: C.gold,
};

export const NAV_TABS = [
  { id:'home',   label:'HOME',   icon:'◎' },
  { id:'battle', label:'BATTLE', icon:'⚔' },
  { id:'avatar', label:'AVATAR', icon:'◈' },
  { id:'coach',  label:'COACH',  icon:'◐' },
  { id:'rank',   label:'RANK',   icon:'◆' },
];

export const EXTRA_TABS = [
  { id:'streak',       label:'🔥 Streak'       },
  { id:'progress',     label:'📈 Progress'     },
  { id:'clan',         label:'⚔️ Clan War'     },
  { id:'achievements', label:'🏅 Achievements' },
  { id:'events',       label:'⚡ Events'       },
  { id:'profile',      label:'👤 Profile'      },
];
