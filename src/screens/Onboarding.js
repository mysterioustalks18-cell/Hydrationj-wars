import React, { useState } from 'react';
import { C } from '../constants';
import Button from '../components/Button';
import { useGame } from '../context/GameContext';

const STEPS = [
  {
    icon: '💧',
    headline: 'Your hydration\nscore is 41',
    body: 'Below average. Most people around you are already ahead of you right now.',
    cta: 'Show me more',
  },
  {
    icon: '📉',
    headline: 'Miss a drink.\nLose your rank.',
    body: 'Scores decay every hour. Drink consistently or fall behind your clan and lose your streak.',
    cta: 'Understood',
  },
  {
    icon: '⚔️',
    headline: 'Your clan needs\nyou every day.',
    body: 'Compete in Clan Wars. Climb the global board. Don\'t be the weakest link in AquaForce.',
    cta: 'Let\'s go →',
  },
];

export default function Onboarding() {
  const { setOnboarded } = useGame();
  const [step, setStep] = useState(0);
  const s = STEPS[step];

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 28px',
        animation: 'fadeInScale 0.4s ease',
      }}
    >
      {/* Glow background orb */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${C.primary}12 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Icon */}
      <div
        style={{
          fontSize: 80,
          marginBottom: 32,
          filter: `drop-shadow(0 0 28px ${C.primary}99)`,
          animation: 'floatSlow 3s ease-in-out infinite',
        }}
      >
        {s.icon}
      </div>

      {/* Headline */}
      <h1
        style={{
          color: C.white,
          fontSize: 32,
          fontWeight: 800,
          fontFamily: C.fontDisplay,
          textAlign: 'center',
          whiteSpace: 'pre-line',
          lineHeight: 1.2,
          marginBottom: 16,
          animation: 'slideUp 0.5s ease',
        }}
      >
        {s.headline}
      </h1>

      {/* Body */}
      <p
        style={{
          color: C.mutedLight,
          fontSize: 15,
          fontFamily: C.fontBody,
          textAlign: 'center',
          lineHeight: 1.7,
          marginBottom: 52,
          maxWidth: 300,
          animation: 'slideUp 0.6s ease',
        }}
      >
        {s.body}
      </p>

      {/* Dots */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 36 }}>
        {STEPS.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === step ? 28 : 7,
              height: 7,
              borderRadius: 4,
              background: i === step ? C.primary : C.border,
              boxShadow: i === step ? `0 0 12px ${C.primary}` : 'none',
              transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          />
        ))}
      </div>

      {/* CTA */}
      <Button
        variant={step === 2 ? 'solid' : 'primary'}
        onClick={() => (step < 2 ? setStep(step + 1) : setOnboarded(true))}
      >
        {s.cta}
      </Button>

      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          style={{
            marginTop: 16,
            background: 'none',
            border: 'none',
            color: C.muted,
            fontFamily: C.fontBody,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          ← Back
        </button>
      )}
    </div>
  );
}
