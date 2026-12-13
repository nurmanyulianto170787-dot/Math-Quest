import React from 'react';
import { AvatarAccessory, AvatarBase } from '../types/game';

interface AvatarSvgProps {
  base: AvatarBase;
  color: string;
  accessory: AvatarAccessory;
  size?: number;
  className?: string;
}

export const AvatarSvg: React.FC<AvatarSvgProps> = ({
  base,
  color,
  accessory,
  size = 84,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
    >
      {/* Background circle */}
      <circle cx="60" cy="60" r="54" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="3" />

      {/* Cape accessory behind character */}
      {accessory === 'cape' && (
        <path
          d="M28 74 Q22 102 36 108 L84 108 Q98 102 92 74 Z"
          fill="#dc2626"
          stroke="#991b1b"
          strokeWidth="2.5"
        />
      )}

      {/* Body */}
      <path
        d="M36 96 C36 76 84 76 84 96 L84 104 C70 110 50 110 36 104 Z"
        fill={color}
      />

      {/* Character head */}
      {base === 'explorer' && (
        <g>
          <circle cx="60" cy="54" r="24" fill="#fde68a" stroke="#78350f" strokeWidth="2.5" />
          <path d="M37 48 Q60 28 83 48" fill="#78350f" />
          <circle cx="51" cy="56" r="3.2" fill="#1e293b" />
          <circle cx="69" cy="56" r="3.2" fill="#1e293b" />
          <path d="M53 65 Q60 71 67 65" fill="none" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {base === 'owl' && (
        <g>
          <circle cx="60" cy="54" r="24" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
          <path d="M40 38 L46 46 L52 40 Z" fill="#64748b" />
          <path d="M80 38 L74 46 L68 40 Z" fill="#64748b" />
          <circle cx="50" cy="54" r="8" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <circle cx="70" cy="54" r="8" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <circle cx="50" cy="54" r="3.2" fill="#0f172a" />
          <circle cx="70" cy="54" r="3.2" fill="#0f172a" />
          <polygon points="56,60 64,60 60,67" fill="#f59e0b" />
        </g>
      )}

      {base === 'astronaut' && (
        <g>
          <circle cx="60" cy="54" r="25" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
          <rect x="41" y="42" width="38" height="23" rx="11" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" />
          <path d="M47 48 L55 46" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="52" cy="54" r="2.5" fill="#0f172a" />
          <circle cx="68" cy="54" r="2.5" fill="#0f172a" />
        </g>
      )}

      {base === 'otter' && (
        <g>
          <circle cx="38" cy="40" r="7" fill="#9a6b48" stroke="#5c3a21" strokeWidth="2" />
          <circle cx="82" cy="40" r="7" fill="#9a6b48" stroke="#5c3a21" strokeWidth="2" />
          <circle cx="60" cy="55" r="24" fill="#b4845e" stroke="#5c3a21" strokeWidth="2.5" />
          <ellipse cx="60" cy="61" rx="14" ry="10" fill="#fef3c7" />
          <circle cx="51" cy="51" r="3" fill="#0f172a" />
          <circle cx="69" cy="51" r="3" fill="#0f172a" />
          <ellipse cx="60" cy="58" rx="4" ry="2.8" fill="#1e293b" />
        </g>
      )}

      {/* Accessories */}
      {accessory === 'hat' && (
        <g>
          <ellipse cx="60" cy="33" rx="28" ry="6" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <path d="M44 33 L48 16 Q60 13 72 16 L76 33 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
        </g>
      )}

      {accessory === 'crown' && (
        <polygon
          points="42,33 46,16 54,25 60,13 66,25 74,16 78,33"
          fill="#facc15"
          stroke="#b45309"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {accessory === 'visor' && (
        <g>
          <rect x="41" y="48" width="38" height="12" rx="5" fill="#22d3ee" fillOpacity="0.72" stroke="#0891b2" strokeWidth="2" />
          <line x1="47" y1="52" x2="54" y2="52" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
