'use client';

import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { standardGiziMBG } from '@/lib/tkpi';

const COLORS = {
  kalori: '#f59e0b',
  protein: '#ef4444',
  lemak: '#8b5cf6',
  karbohidrat: '#3b82f6',
  serat: '#22d3a0',
};

const LABELS = {
  kalori: 'Kalori',
  protein: 'Protein',
  lemak: 'Lemak',
  karbohidrat: 'Karbo',
  serat: 'Serat',
};

export default function NutriChart({ giziTotal, className }) {
  const std = standardGiziMBG;

  const radarData = Object.entries(std).map(([key, s]) => {
    const nilai = giziTotal[key] || 0;
    const persen = Math.min(150, Math.round((nilai / s.ideal) * 100));
    return {
      subject: LABELS[key],
      nilai: persen,
      fullMark: 150,
    };
  });

  const keys = Object.keys(std);

  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Radar chart */}
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} margin={{ top: 10, right: 30, left: 30, bottom: 10 }}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
            />
            <Radar
              name="Nilai Gizi"
              dataKey="nilai"
              stroke="#22d3a0"
              fill="#22d3a0"
              fillOpacity={0.15}
              dot={{ r: 4, fill: '#22d3a0' }}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(15, 25, 50, 0.95)',
                border: '1px solid rgba(100, 150, 255, 0.2)',
                borderRadius: 10,
                color: '#f0f4ff',
                fontSize: 13,
              }}
              formatter={(v) => [`${v}% dari ideal`, 'Pencapaian']}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Bar breakdown per nutrisi */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {keys.map((key) => {
          const nilai = giziTotal[key] || 0;
          const s = std[key];
          const persen = Math.min(100, (nilai / s.max) * 100);
          const color = COLORS[key];

          return (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {LABELS[key]}
                </span>
                <div style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color }}>
                    {nilai.toFixed(1)}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {s.satuan} / ideal {s.ideal}{s.satuan}
                  </span>
                </div>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${persen}%`,
                    background: `linear-gradient(90deg, ${color}80, ${color})`,
                    boxShadow: `0 0 8px ${color}40`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
