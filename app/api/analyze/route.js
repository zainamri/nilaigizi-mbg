import { zonaOmprengan } from '@/lib/tkpi';

const PROMPT = `Kamu adalah sistem AI yang menganalisis foto omprengan (baki makan kotak bersekat) dari Program Makan Bergizi Gratis (MBG) Indonesia.

Omprengan MBG memiliki 5 zona/kompartemen bersekat:
- Zona 1 (biasanya terbesar): nasi/karbohidrat
- Zona 2: lauk hewani (ayam, ikan, telur, daging)
- Zona 3: lauk nabati (tempe, tahu, kacang-kacangan)
- Zona 4: sayuran (bayam, kangkung, wortel, buncis, dll)
- Zona 5: buah (pisang, jeruk, semangka, dll)

Tugasmu: Analisis foto ini dan identifikasi jenis makanan di SETIAP zona.

ATURAN:
- Jawab HANYA dalam format JSON valid, tidak ada teks tambahan
- Gunakan nama makanan dalam Bahasa Indonesia yang umum
- Jika zona tidak terlihat jelas atau kosong, tulis "kosong"
- Berikan confidence 0.0-1.0 untuk setiap identifikasi

FORMAT JAWABAN (harus persis seperti ini):
{
  "zona1": {"makanan": "nasi putih", "confidence": 0.95, "catatan": "porsi terlihat penuh"},
  "zona2": {"makanan": "ayam goreng", "confidence": 0.88, "catatan": "terlihat 1 potong"},
  "zona3": {"makanan": "tempe goreng", "confidence": 0.92, "catatan": "2 potong tempe"},
  "zona4": {"makanan": "tumis kangkung", "confidence": 0.85, "catatan": "sayuran hijau"},
  "zona5": {"makanan": "pisang", "confidence": 0.90, "catatan": "1 buah pisang ambon"}
}`;

function getDemoResult() {
  const samples = [
    {
      zona1: { makanan: 'nasi putih', confidence: 0.97, catatan: 'porsi normal ~200g' },
      zona2: { makanan: 'ayam goreng', confidence: 0.92, catatan: '1 potong paha/dada' },
      zona3: { makanan: 'tempe goreng', confidence: 0.89, catatan: '2 potong tempe' },
      zona4: { makanan: 'tumis kangkung', confidence: 0.85, catatan: 'sayuran hijau cukup' },
      zona5: { makanan: 'pisang', confidence: 0.95, catatan: '1 buah pisang ambon' },
    },
    {
      zona1: { makanan: 'nasi putih', confidence: 0.96, catatan: 'porsi standar' },
      zona2: { makanan: 'ikan goreng', confidence: 0.88, catatan: '1 ekor ikan kecil' },
      zona3: { makanan: 'tahu goreng', confidence: 0.91, catatan: '2 potong tahu' },
      zona4: { makanan: 'sayur bayam', confidence: 0.83, catatan: 'bayam rebus' },
      zona5: { makanan: 'jeruk', confidence: 0.93, catatan: '1 buah jeruk' },
    },
    {
      zona1: { makanan: 'nasi merah', confidence: 0.87, catatan: 'beras merah' },
      zona2: { makanan: 'telur rebus', confidence: 0.94, catatan: '1 butir telur' },
      zona3: { makanan: 'tempe goreng', confidence: 0.90, catatan: 'tempe bacem' },
      zona4: { makanan: 'wortel rebus', confidence: 0.86, catatan: 'sayur wortel' },
      zona5: { makanan: 'pepaya', confidence: 0.92, catatan: 'potongan pepaya' },
    },
  ];
  return samples[Math.floor(Math.random() * samples.length)];
}

function extractJSON(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try { return JSON.parse(match[0]); } catch { return null; }
}

// ── Gemini Vision ──────────────────────────────────────────────
async function analyzeWithGemini(base64Image, mediaType, apiKey) {
  const model = 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const body = {
    contents: [{
      parts: [
        { inline_data: { mime_type: mediaType, data: base64Image } },
        { text: PROMPT },
      ],
    }],
    generationConfig: { maxOutputTokens: 600, temperature: 0.1 },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json();
    const msg = err?.error?.message || 'Gemini API error';
    if (res.status === 400 && msg.includes('API_KEY')) throw new Error('API Key Gemini tidak valid.');
    if (res.status === 429) throw new Error('Batas request Gemini tercapai. Coba beberapa detik lagi.');
    throw new Error(msg);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const hasil = extractJSON(text);
  if (!hasil) throw new Error('Gemini tidak menghasilkan format JSON yang valid.');
  return hasil;
}

// ── Claude Vision ──────────────────────────────────────────────
async function analyzeWithClaude(base64Image, mediaType, apiKey) {
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey });

  const response = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 600,
    messages: [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: mediaType, data: base64Image } },
        { type: 'text', text: PROMPT },
      ],
    }],
  });

  const text = response.content[0].text.trim();
  const hasil = extractJSON(text);
  if (!hasil) throw new Error('Claude tidak menghasilkan format JSON yang valid.');
  return hasil;
}

// ── Main route ─────────────────────────────────────────────────
export async function POST(request) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get('image');
    const apiKey = formData.get('apiKey') || '';
    const provider = formData.get('provider') || 'gemini'; // 'gemini' | 'claude'

    if (!imageFile) {
      return Response.json({ error: 'Tidak ada gambar yang dikirim.' }, { status: 400 });
    }

    // Resolve API key: prioritas dari request, fallback ke env var
    const geminiEnvKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_KEY || '';
    const claudeEnvKey = process.env.ANTHROPIC_API_KEY || '';

    let resolvedKey = apiKey.trim();
    let resolvedProvider = provider;

    // Auto-detect provider dari key jika tidak ada input user
    if (!resolvedKey) {
      if (geminiEnvKey) { resolvedKey = geminiEnvKey; resolvedProvider = 'gemini'; }
      else if (claudeEnvKey) { resolvedKey = claudeEnvKey; resolvedProvider = 'claude'; }
    }

    // Demo mode jika masih tidak ada key
    if (!resolvedKey) {
      return Response.json({ demoMode: true, provider: 'demo', hasil: getDemoResult() });
    }

    const bytes = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString('base64');
    const mediaType = imageFile.type || 'image/jpeg';

    let hasil;
    let usedProvider = resolvedProvider;

    if (resolvedProvider === 'claude' || resolvedKey.startsWith('sk-ant')) {
      hasil = await analyzeWithClaude(base64Image, mediaType, resolvedKey);
      usedProvider = 'claude';
    } else {
      hasil = await analyzeWithGemini(base64Image, mediaType, resolvedKey);
      usedProvider = 'gemini';
    }

    return Response.json({ demoMode: false, provider: usedProvider, hasil });

  } catch (error) {
    console.error('Analyze error:', error);
    const msg = error.message || 'Terjadi kesalahan server.';
    const status = msg.includes('tidak valid') ? 401 : 500;
    return Response.json({ error: msg }, { status });
  }
}
