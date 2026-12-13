import React from 'react';
import { VisualAid } from '../types/game';

interface VisualAidSvgProps {
  aid: VisualAid;
}

export const VisualAidSvg: React.FC<VisualAidSvgProps> = ({ aid }) => {
  if (aid.type === 'fraction_circle' && aid.numerator && aid.denominator) {
    const den = aid.denominator;
    const num = aid.numerator;
    const r = 44;
    const cx = 56;
    const cy = 56;
    const slices = Array.from({ length: den }, (_, i) => {
      const startAngle = (i * 2 * Math.PI) / den - Math.PI / 2;
      const endAngle = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const largeArc = 2 * Math.PI / den > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      return (
        <path
          key={i}
          d={d}
          fill={i < num ? '#0d9488' : '#e2e8f0'}
          stroke="#0f172a"
          strokeWidth="2"
        />
      );
    });
    return (
      <svg width="112" height="112" viewBox="0 0 112 112" className="mx-auto shrink-0">
        {slices}
      </svg>
    );
  }

  if (aid.type === 'rectangle') {
    return (
      <svg width="170" height="96" viewBox="0 0 170 96" className="mx-auto shrink-0">
        <rect x="20" y="24" width="108" height="54" rx="4" fill="#0d9488" fillOpacity="0.18" stroke="#0d9488" strokeWidth="3" />
        <text x="74" y="16" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
          {aid.widthLabel}
        </text>
        <text x="148" y="55" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
          {aid.heightLabel}
        </text>
      </svg>
    );
  }

  if (aid.type === 'number_line' && aid.start !== undefined && aid.end !== undefined) {
    const start = aid.start;
    const end = aid.end;
    const highlight = aid.highlight ?? 0;
    const pct = ((highlight - start) / (end - start)) * 180 + 20;
    const zeroPct = ((0 - start) / (end - start)) * 180 + 20;
    return (
      <svg width="220" height="60" viewBox="0 0 220 60" className="mx-auto shrink-0">
        <line x1="16" y1="30" x2="204" y2="30" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1={zeroPct} y1="22" x2={zeroPct} y2="38" stroke="#0f172a" strokeWidth="2.5" />
        <text x={zeroPct} y="52" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-bold">0</text>
        <circle cx={pct} cy="30" r="6" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
        <text x={pct} y="16" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold">{highlight}</text>
      </svg>
    );
  }

  if (aid.type === 'balance') {
    return (
      <svg width="210" height="80" viewBox="0 0 210 80" className="mx-auto shrink-0">
        <polygon points="105,42 93,70 117,70" fill="#64748b" />
        <line x1="30" y1="40" x2="180" y2="40" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <rect x="20" y="16" width="66" height="22" rx="6" fill="#0d9488" />
        <text x="53" y="31" textAnchor="middle" className="fill-white text-xs font-bold">{aid.leftExpr}</text>
        <rect x="124" y="16" width="66" height="22" rx="6" fill="#f59e0b" />
        <text x="157" y="31" textAnchor="middle" className="fill-slate-950 text-xs font-bold">{aid.rightExpr}</text>
      </svg>
    );
  }

  if (aid.type === 'triangle') {
    return (
      <svg width="190" height="106" viewBox="0 0 190 106" className="mx-auto shrink-0">
        <polygon points="95,16 32,88 158,88" fill="#6366f1" fillOpacity="0.16" stroke="#6366f1" strokeWidth="3" strokeLinejoin="round" />
        {aid.widthLabel && (
          <text x="95" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
            {aid.widthLabel}
          </text>
        )}
        {aid.heightLabel && (
          <>
            <line x1="95" y1="16" x2="95" y2="88" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 3" />
            <text x="116" y="56" textAnchor="start" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
              {aid.heightLabel}
            </text>
          </>
        )}
        {aid.angleA && (
          <text x="55" y="81" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">
            {aid.angleA}
          </text>
        )}
        {aid.angleB && (
          <text x="135" y="81" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">
            {aid.angleB}
          </text>
        )}
        {aid.angleC && (
          <text x="95" y="38" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold">
            {aid.angleC}
          </text>
        )}
      </svg>
    );
  }

  if (aid.type === 'bar_chart' && aid.bars && aid.bars.length > 0) {
    const maxVal = Math.max(...aid.bars.map((b) => b.value), 1);
    const colW = 160 / aid.bars.length;
    const colors = ['#0d9488', '#0ea5e9', '#6366f1', '#f59e0b'];
    return (
      <svg width="210" height="106" viewBox="0 0 210 106" className="mx-auto shrink-0">
        <line x1="22" y1="84" x2="196" y2="84" stroke="#64748b" strokeWidth="2" />
        {aid.bars.map((b, i) => {
          const barH = Math.max(10, Math.round((b.value / maxVal) * 56));
          const x = 30 + i * colW + (colW - 24) / 2;
          const y = 84 - barH;
          return (
            <g key={b.label}>
              <rect x={x} y={y} width="24" height={barH} rx="4" fill={colors[i % colors.length]} />
              <text x={x + 12} y={y - 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">
                {b.value}
              </text>
              <text x={x + 12} y="98" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return null;
};
