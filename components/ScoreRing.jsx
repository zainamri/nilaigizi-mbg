'use client';

import { useEffect, useRef, useState } from 'react';
import { interpretasiSkor } from '@/lib/tkpi';

export default function ScoreRing({ skor, size = 180 }) {
  const [displaySkor, setDisplaySkor] = useState(0);
  const [animated, setAnimated] = useState(false);
  const interp = interpretasiSkor(skor);

  const radius = (size / 2) - 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displaySkor / 100) * circumference;

  useEffect(() => {
    setDisplaySkor(0);
    setAnimated(false);
    const timer = setTimeout(() => {
      setAnimated(true);
      let current = 0;
      const step = skor / 50;
      const interval = setInterval(() => {
        current = Math.min(current + step, skor);
        setDisplaySkor(Math.round(current));
        if (current >= skor) clearInterval(interval);
      }, 20);
      return () => clearInterval(interval);
    }, 100);
    return () => clearTimeout(timer);
  }, [skor]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={12}
          />
          {/* Progress */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={interp.warna}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: animated ? 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
              filter: `drop-shadow(0 0 8px ${interp.warna}80)`,
            }}
          />
        </svg>

        {/* Center text */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
        }}>
          <span style={{
            fontSize: size > 150 ? 40 : 28,
            fontWeight: 800,
            color: interp.warna,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            lineHeight: 1,
            textShadow: `0 0 20px ${interp.warna}60`,
          }}>
            {displaySkor}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
            / 100
          </span>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <span className={`badge ${interp.badge}`} style={{ fontSize: 13, padding: '5px 14px' }}>
          {interp.label}
        </span>
        <p style={{ color: 'var(--text-secondary)', fontSize: 12, marginTop: 8, maxWidth: 200, lineHeight: 1.5, textAlign: 'center' }}>
          {interp.keterangan}
        </p>
      </div>
    </div>
  );
}
