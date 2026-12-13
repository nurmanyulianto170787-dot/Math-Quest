import React from 'react';
import { StageDef } from '../types/game';

interface GuardianSvgProps {
  type: StageDef['guardianType'];
  mood?: 'idle' | 'happy' | 'hit';
  size?: number;
}

export const GuardianSvg: React.FC<GuardianSvgProps> = ({ type, mood = 'idle', size = 104 }) => {
  const palette: Record<StageDef['guardianType'], { body: string; accent: string }> = {
    owl: { body: '#64748b', accent: '#f59e0b' },
    monkey: { body: '#a16207', accent: '#fde68a' },
    crab: { body: '#ef4444', accent: '#fca5a5' },
    turtle: { body: '#10b981', accent: '#fde047' },
    golem: { body: '#475569', accent: '#2dd4bf' },
    falcon: { body: '#3b82f6', accent: '#fbbf24' },
    sphinx: { body: '#d97706', accent: '#fef08a' },
    dragon: { body: '#7c3aed', accent: '#34d399' },
  };
  const colors = palette[type];

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="34" ry="7" fill="#0f172a" fillOpacity="0.22" />

      {/* Horns/Wings/Claws depending on guardian */}
      {(type === 'dragon' || type === 'falcon') && (
        <g>
          <path d="M22 52 Q6 30 28 32 L42 54 Z" fill={colors.accent} opacity="0.85" />
          <path d="M98 52 Q114 30 92 32 L78 54 Z" fill={colors.accent} opacity="0.85" />
        </g>
      )}
      {type === 'crab' && (
        <g>
          <circle cx="22" cy="46" r="10" fill={colors.body} />
          <circle cx="98" cy="46" r="10" fill={colors.body} />
        </g>
      )}

      {/* Main body */}
      <rect x="28" y="32" width="64" height="66" rx="28" fill={colors.body} stroke="#0f172a" strokeWidth="3" />
      <ellipse cx="60" cy="74" rx="20" ry="16" fill={colors.accent} opacity="0.85" />

      {/* Eyes */}
      {mood === 'hit' ? (
        <g stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round">
          <line x1="42" y1="48" x2="50" y2="56" />
          <line x1="50" y1="48" x2="42" y2="56" />
          <line x1="70" y1="48" x2="78" y2="56" />
          <line x1="78" y1="48" x2="70" y2="56" />
        </g>
      ) : (
        <g>
          <circle cx="46" cy="52" r="7" fill="#ffffff" />
          <circle cx="74" cy="52" r="7" fill="#ffffff" />
          <circle cx="46" cy="52" r="3.2" fill="#0f172a" />
          <circle cx="74" cy="52" r="3.2" fill="#0f172a" />
        </g>
      )}

      {/* Mouth */}
      {mood === 'happy' ? (
        <path d="M48 68 Q60 79 72 68" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
      ) : mood === 'hit' ? (
        <circle cx="60" cy="70" r="5" fill="#0f172a" />
      ) : (
        <path d="M51 69 L69 69" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
      )}
    </svg>
  );
};
