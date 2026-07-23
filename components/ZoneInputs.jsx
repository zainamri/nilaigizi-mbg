'use client';

import { useState } from 'react';
import { zonaOmprengan, tkpiDatabase, cariMakananTKPI } from '@/lib/tkpi';
import { Edit3, Check, X, ChevronDown } from 'lucide-react';

export default function ZoneInputs({ zonaData, onChange, aiHasil }) {
  const [editing, setEditing] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(null);

  const getSuggestions = (query, zonaDb) => {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    return tkpiDatabase
      .filter(m => m.zonaDb === zonaDb || !zonaDb)
      .filter(m =>
        m.nama.toLowerCase().includes(q) ||
        m.sinonim.some(s => s.toLowerCase().includes(q))
      )
      .slice(0, 6);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {zonaOmprengan.map((zona) => {
        const data = zonaData[zona.kode] || { makanan: '', berat: '' };
        const ai = aiHasil?.[`zona${zona.id}`];
        const suggestions = getSuggestions(data.makanan, zona.zonaDb);
        const isEditing = editing === zona.kode;

        return (
          <div key={zona.id} className="zone-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div
                className="zone-indicator"
                style={{ backgroundColor: zona.warna, color: zona.warna }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>
                {zona.icon} {zona.nama}
              </span>
              {ai && (
                <span style={{
                  fontSize: 10,
                  color: 'var(--green-primary)',
                  background: 'rgba(34,211,160,0.1)',
                  padding: '2px 8px',
                  borderRadius: 99,
                  border: '1px solid rgba(34,211,160,0.2)',
                }}>
                  AI: {Math.round((ai.confidence || 0) * 100)}%
                </span>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}>
              {/* Food name input with suggestions */}
              <div style={{ position: 'relative' }}>
                <input
                  className="input-field"
                  placeholder={ai ? ai.makanan : `Nama makanan di ${zona.nama.toLowerCase()}...`}
                  value={data.makanan}
                  onChange={(e) => {
                    onChange(zona.kode, 'makanan', e.target.value);
                    setShowDropdown(zona.kode);
                  }}
                  onFocus={() => setShowDropdown(zona.kode)}
                  onBlur={() => setTimeout(() => setShowDropdown(null), 200)}
                  style={{ paddingRight: 32 }}
                />
                {data.makanan && (
                  <button
                    onClick={() => onChange(zona.kode, 'makanan', '')}
                    style={{
                      position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--text-muted)', padding: 2,
                    }}
                  >
                    <X size={12} />
                  </button>
                )}

                {/* Suggestions dropdown */}
                {showDropdown === zona.kode && suggestions.length > 0 && (
                  <div style={{
                    position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100,
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    marginTop: 4,
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                  }}>
                    {suggestions.map((s) => (
                      <button
                        key={s.id}
                        onMouseDown={() => {
                          onChange(zona.kode, 'makanan', s.nama);
                          setShowDropdown(null);
                        }}
                        style={{
                          width: '100%', textAlign: 'left',
                          padding: '9px 14px',
                          background: 'none', border: 'none', cursor: 'pointer',
                          color: 'var(--text-primary)', fontSize: 13,
                          borderBottom: '1px solid rgba(255,255,255,0.04)',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        }}
                        className="hover-bg"
                      >
                        <span>{s.nama}</span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          {s.kalori} kkal/100g
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Weight input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input
                  className="input-field"
                  type="number"
                  placeholder="gram"
                  min="0"
                  max="999"
                  value={data.berat}
                  onChange={(e) => onChange(zona.kode, 'berat', e.target.value)}
                  style={{ width: 80, textAlign: 'right' }}
                />
                <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>g</span>
              </div>
            </div>

            {/* AI suggestion row */}
            {ai && !data.makanan && (
              <button
                onClick={() => onChange(zona.kode, 'makanan', ai.makanan)}
                style={{
                  marginTop: 8, padding: '6px 10px',
                  background: 'rgba(34,211,160,0.08)',
                  border: '1px dashed rgba(34,211,160,0.3)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--green-primary)', fontSize: 12,
                  cursor: 'pointer', width: '100%', textAlign: 'left',
                }}
              >
                ✨ AI mendeteksi: <strong>{ai.makanan}</strong> — klik untuk gunakan
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
