'use client';
import { useState, useCallback } from 'react';
import { cariMakananTKPI, hitungSkorGizi, interpretasiSkor, zonaOmprengan } from '@/lib/tkpi';
import ImageUploader from '@/components/ImageUploader';
import ZoneInputs from '@/components/ZoneInputs';
import ScoreRing from '@/components/ScoreRing';
import NutriChart from '@/components/NutriChart';
import Toast, { showToast } from '@/components/Toast';
import { Scan, Settings, History, ChevronRight, Loader2, FlaskConical, RotateCcw, Info, Key } from 'lucide-react';

const defaultZona = () => Object.fromEntries(zonaOmprengan.map(z => [z.kode, { makanan: '', berat: '' }]));

function hitungGiziTotal(zonaData) {
  let total = { kalori: 0, protein: 0, lemak: 0, karbohidrat: 0, serat: 0 };
  zonaOmprengan.forEach(z => {
    const d = zonaData[z.kode];
    if (!d?.makanan || !d?.berat) return;
    const berat = parseFloat(d.berat) || 0;
    const item = cariMakananTKPI(d.makanan);
    if (item && berat > 0) {
      const f = berat / 100;
      total.kalori += item.kalori * f;
      total.protein += item.protein * f;
      total.lemak += item.lemak * f;
      total.karbohidrat += item.karbohidrat * f;
      total.serat += item.serat * f;
    }
  });
  return total;
}

export default function Home() {
  const [tab, setTab] = useState('scan');
  const [imageFile, setImageFile] = useState(null);
  const [zonaData, setZonaData] = useState(defaultZona());
  const [aiHasil, setAiHasil] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [history, setHistory] = useState([]);
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState('gemini');
  const [showSettings, setShowSettings] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  const handleZoneChange = useCallback((zona, field, val) => {
    setZonaData(prev => ({ ...prev, [zona]: { ...prev[zona], [field]: val } }));
  }, []);

  const runAI = async () => {
    if (!imageFile) { showToast('Upload foto omprengan dulu!', 'error'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('image', imageFile);
      if (apiKey) fd.append('apiKey', apiKey);
      fd.append('provider', provider);
      const res = await fetch('/api/analyze', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) { showToast(data.error || 'Gagal analisis AI', 'error'); return; }
      setAiHasil(data.hasil);
      setDemoMode(data.demoMode);
      // Auto-fill nama makanan dari AI
      zonaOmprengan.forEach(z => {
        const aiZ = data.hasil[`zona${z.id}`];
        if (aiZ?.makanan) handleZoneChange(z.kode, 'makanan', aiZ.makanan);
      });
      showToast(data.demoMode ? '🎭 Mode Demo: AI mensimulasikan hasil deteksi' : '✅ AI berhasil mendeteksi makanan!', data.demoMode ? 'info' : 'success');
    } catch (e) {
      showToast('Gagal terhubung ke server', 'error');
    } finally {
      setLoading(false);
    }
  };

  const hitung = () => {
    const filled = zonaOmprengan.filter(z => zonaData[z.kode]?.makanan && zonaData[z.kode]?.berat);
    if (filled.length === 0) { showToast('Isi minimal 1 zona (nama + berat) untuk menghitung', 'error'); return; }
    const giziTotal = hitungGiziTotal(zonaData);
    const skor = hitungSkorGizi(giziTotal);
    const interp = interpretasiSkor(skor);
    const record = {
      id: Date.now(),
      waktu: new Date().toLocaleString('id-ID'),
      skor,
      label: interp.label,
      warna: interp.warna,
      giziTotal,
      zonaData: { ...zonaData },
      demoMode,
    };
    setHasil(record);
    setHistory(prev => [record, ...prev.slice(0, 19)]);
    setTab('hasil');
    showToast(`Skor Gizi: ${skor}/100 — ${interp.label}`, skor >= 80 ? 'success' : skor >= 60 ? 'info' : 'error');
  };

  const reset = () => {
    setZonaData(defaultZona());
    setAiHasil(null);
    setImageFile(null);
    setHasil(null);
    setDemoMode(false);
    setTab('scan');
  };

  const giziPreview = hitungGiziTotal(zonaData);
  const adaIsi = zonaOmprengan.some(z => zonaData[z.kode]?.makanan && zonaData[z.kode]?.berat);

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="bg-mesh" />
      <Toast />

      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        borderBottom: '1px solid var(--border)',
        background: 'rgba(8,14,31,0.85)',
        backdropFilter: 'blur(20px)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--green-primary), var(--blue-primary))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, boxShadow: '0 4px 12px rgba(34,211,160,0.3)',
            }}>🍱</div>
            <div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 17, letterSpacing: '-0.02em' }}>
                <span className="text-gradient">NilaiGizi</span>{' '}
                <span style={{ color: 'var(--text-primary)' }}>MBG</span>
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                Platform Penilai Gizi AI · BRIN AIDeaNation 2026
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span className="badge badge-green" style={{ fontSize: 11 }}>MVP v1.0</span>
            <button
              onClick={() => setShowSettings(s => !s)}
              className="btn-secondary"
              style={{ padding: '8px 12px' }}
            >
              <Key size={15} />
              <span style={{ fontSize: 13 }}>API Key</span>
            </button>
          </div>
        </div>

        {/* API key settings panel */}
        {showSettings && (
          <div className="container" style={{ paddingBottom: 20 }}>
            {/* Provider selector */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              {[
                { id: 'gemini', label: '✨ Gemini (Gratis)', sub: 'aistudio.google.com' },
                { id: 'claude', label: '🤖 Claude (Berbayar)', sub: 'console.anthropic.com' },
              ].map(p => (
                <button
                  key={p.id}
                  onClick={() => setProvider(p.id)}
                  style={{
                    flex: 1, padding: '10px 14px',
                    background: provider === p.id ? 'rgba(34,211,160,0.12)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${provider === p.id ? 'var(--green-primary)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                    color: provider === p.id ? 'var(--green-primary)' : 'var(--text-secondary)',
                    fontWeight: provider === p.id ? 600 : 400, fontSize: 13, textAlign: 'left',
                  }}
                >
                  <div>{p.label}</div>
                  <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{p.sub}</div>
                </button>
              ))}
            </div>

            {provider === 'gemini' ? (
              <div className="api-notice" style={{ marginBottom: 12, flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Info size={15} style={{ flexShrink: 0 }} />
                  <strong>Cara dapat Gemini API Key (GRATIS, tanpa kartu kredit):</strong>
                </div>
                <ol style={{ paddingLeft: 20, fontSize: 12, lineHeight: 2 }}>
                  <li>Buka <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" style={{ color: 'var(--blue-secondary)' }}>aistudio.google.com/apikey</a></li>
                  <li>Login dengan akun Google kamu</li>
                  <li>Klik <strong>"Create API Key"</strong> → pilih project → salin key-nya</li>
                  <li>Paste ke kolom di bawah ini</li>
                </ol>
              </div>
            ) : (
              <div className="api-notice" style={{ marginBottom: 12 }}>
                <Info size={15} style={{ flexShrink: 0 }} />
                <span>Claude memerlukan saldo. Isi di <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: 'var(--blue-secondary)' }}>console.anthropic.com</a> → Billing.</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <input
                className="input-field"
                type="password"
                placeholder={provider === 'gemini' ? 'AIzaSy...' : 'sk-ant-api...'}
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                style={{ flex: 1, fontFamily: 'monospace' }}
              />
              <button className="btn-primary" onClick={() => { setShowSettings(false); showToast(`API Key ${provider === 'gemini' ? 'Gemini' : 'Claude'} disimpan!`, 'success'); }}>
                Simpan
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'rgba(8,14,31,0.6)', backdropFilter: 'blur(10px)' }}>
        <div className="container" style={{ display: 'flex', gap: 0 }}>
          {[
            { id: 'scan', label: 'Scan & Input', icon: <Scan size={15} /> },
            { id: 'hasil', label: 'Hasil Analisis', icon: <FlaskConical size={15} />, disabled: !hasil },
            { id: 'riwayat', label: `Riwayat (${history.length})`, icon: <History size={15} /> },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => !t.disabled && setTab(t.id)}
              style={{
                padding: '14px 20px',
                background: 'none',
                border: 'none',
                borderBottom: tab === t.id ? '2px solid var(--green-primary)' : '2px solid transparent',
                color: tab === t.id ? 'var(--green-primary)' : t.disabled ? 'var(--text-muted)' : 'var(--text-secondary)',
                cursor: t.disabled ? 'default' : 'pointer',
                display: 'flex', alignItems: 'center', gap: 7,
                fontSize: 13, fontWeight: tab === t.id ? 600 : 400,
                transition: 'all 0.2s',
              }}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>

        {/* ── TAB: SCAN ── */}
        {tab === 'scan' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 1100, margin: '0 auto' }}>

            {/* Left: Upload */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="glass-card" style={{ padding: 24 }}>
                <div style={{ marginBottom: 16 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>1. Upload Foto Omprengan</h2>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Foto dari atas (top-down) agar semua zona terlihat</p>
                </div>
                <ImageUploader onImageChange={setImageFile} />

                <button
                  className="btn-primary"
                  style={{ width: '100%', marginTop: 16, justifyContent: 'center' }}
                  onClick={runAI}
                  disabled={loading || !imageFile}
                >
                  {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Menganalisis AI...</> : <><Scan size={16} /> Analisis dengan AI</>}
                </button>

                {demoMode && (
                  <div className="api-notice" style={{ marginTop: 12 }}>
                    <FlaskConical size={15} style={{ flexShrink: 0 }} />
                    <span>Mode Demo aktif — set API Key untuk analisis gambar nyata</span>
                  </div>
                )}
              </div>

              {/* Preview gizi live */}
              {adaIsi && (
                <div className="glass-card" style={{ padding: 24 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--text-secondary)' }}>
                    Preview Gizi (Live)
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                      { label: 'Kalori', val: giziPreview.kalori, unit: 'kkal', color: '#f59e0b' },
                      { label: 'Protein', val: giziPreview.protein, unit: 'g', color: '#ef4444' },
                      { label: 'Lemak', val: giziPreview.lemak, unit: 'g', color: '#8b5cf6' },
                      { label: 'Karbohidrat', val: giziPreview.karbohidrat, unit: 'g', color: '#3b82f6' },
                      { label: 'Serat', val: giziPreview.serat, unit: 'g', color: '#22d3a0' },
                    ].map(m => (
                      <div key={m.label} className="macro-pill" style={{ borderColor: `${m.color}30` }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: m.color, boxShadow: `0 0 6px ${m.color}` }} />
                        <div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.label}</div>
                          <div style={{ fontSize: 15, fontWeight: 700, color: m.color }}>{m.val.toFixed(1)} <span style={{ fontSize: 10, fontWeight: 400, color: 'var(--text-muted)' }}>{m.unit}</span></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Zone inputs */}
            <div className="glass-card" style={{ padding: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>2. Input Berat per Zona</h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  Masukkan jenis makanan & berat (gram) tiap kompartemen
                </p>
              </div>

              <ZoneInputs zonaData={zonaData} onChange={handleZoneChange} aiHasil={aiHasil} />

              <hr className="divider" style={{ margin: '20px 0' }} />

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn-secondary" onClick={reset} style={{ flex: 1, justifyContent: 'center' }}>
                  <RotateCcw size={14} /> Reset
                </button>
                <button
                  className="btn-primary"
                  style={{ flex: 2, justifyContent: 'center' }}
                  onClick={hitung}
                  disabled={!adaIsi}
                >
                  <FlaskConical size={16} /> Hitung Nilai Gizi
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: HASIL ── */}
        {tab === 'hasil' && hasil && (
          <div style={{ maxWidth: 1100, margin: '0 auto' }} className="animate-fadeInUp">
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: 22, fontWeight: 800 }}>Hasil Analisis Gizi</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{hasil.waktu}{hasil.demoMode ? ' · Mode Demo' : ''}</p>
              </div>
              <button className="btn-secondary" onClick={reset}>
                <RotateCcw size={14} /> Scan Baru
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24 }}>
              {/* Score card */}
              <div className="glass-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', alignSelf: 'flex-start' }}>Skor Gizi Porsi</h3>
                <ScoreRing skor={hasil.skor} size={190} />

                <hr className="divider" style={{ width: '100%' }} />

                {/* Per zona */}
                <div style={{ width: '100%' }}>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Komposisi Zona</p>
                  {zonaOmprengan.map(z => {
                    const d = hasil.zonaData[z.kode];
                    const found = d?.makanan ? cariMakananTKPI(d.makanan) : null;
                    return (
                      <div key={z.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 13 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: z.warna, flexShrink: 0 }} />
                        <span style={{ flex: 1, color: found ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                          {d?.makanan || '—'}
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>{d?.berat ? `${d.berat}g` : ''}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Chart */}
              <div className="glass-card" style={{ padding: 28 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 20 }}>Profil Nutrisi vs Standar MBG</h3>
                <NutriChart giziTotal={hasil.giziTotal} />

                <hr className="divider" style={{ margin: '24px 0' }} />

                {/* Catatan */}
                <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 10, padding: 14 }}>
                  <p style={{ fontSize: 13, color: 'var(--blue-secondary)', fontWeight: 600, marginBottom: 4 }}>📊 Standar Referensi</p>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    Kalori ideal/porsi: <strong style={{ color: 'var(--text-primary)' }}>500–700 kkal</strong> ·
                    Protein: <strong style={{ color: 'var(--text-primary)' }}>15–30g</strong> ·
                    Serat: <strong style={{ color: 'var(--text-primary)' }}>≥5g</strong><br />
                    Berdasarkan <em>Pedoman Gizi Seimbang Kemenkes RI & Standar MBG BGN 2024</em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: RIWAYAT ── */}
        {tab === 'riwayat' && (
          <div style={{ maxWidth: 1100, margin: '0 auto' }} className="animate-fadeInUp">
            <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Riwayat Scan</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 24 }}>
              {history.length} scan tercatat dalam sesi ini
            </p>

            {history.length === 0 ? (
              <div className="glass-card" style={{ padding: 48, textAlign: 'center' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Belum ada riwayat scan</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 6 }}>Lakukan scan pertama kamu di tab Scan & Input</p>
                <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => setTab('scan')}>
                  <Scan size={15} /> Mulai Scan
                </button>
              </div>
            ) : (
              <div className="glass-card" style={{ overflow: 'hidden' }}>
                {/* Header */}
                <div className="history-row" style={{ borderBottom: '1px solid var(--border)', padding: '10px 16px', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <span>Waktu</span>
                  <span>Kalori</span>
                  <span>Protein</span>
                  <span>Skor Gizi</span>
                  <span></span>
                </div>
                {history.map((h, i) => (
                  <div key={h.id} className="history-row" style={{ borderBottom: i < history.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <div>
                      <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{h.waktu}</div>
                      {h.demoMode && <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Demo</span>}
                    </div>
                    <span style={{ color: '#f59e0b', fontWeight: 600 }}>{h.giziTotal.kalori.toFixed(0)} kkal</span>
                    <span style={{ color: '#ef4444', fontWeight: 600 }}>{h.giziTotal.protein.toFixed(1)}g</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 18, fontWeight: 800, color: h.warna }}>{h.skor}</span>
                      <span className={`badge ${h.skor >= 80 ? 'badge-green' : h.skor >= 60 ? 'badge-yellow' : 'badge-red'}`} style={{ fontSize: 11 }}>{h.label}</span>
                    </div>
                    <button
                      onClick={() => { setHasil(h); setTab('hasil'); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '20px 0', marginTop: 32 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            🍱 NilaiGizi MBG · BRIN AIDeaNation 2026 · Tim: Zain, Nouval, Kasa
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Database: TKPI Kemenkes RI · AI: Gemini / Claude Vision API
          </span>
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
