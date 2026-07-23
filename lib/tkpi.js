/**
 * Database gizi berbasis Tabel Komposisi Pangan Indonesia (TKPI) - Kemenkes RI
 * Nilai per 100 gram bahan makanan (siap santap / siap saji)
 * Sumber: TKPI 2017, Kemenkes RI
 */

export const tkpiDatabase = [
  // === SUMBER KARBOHIDRAT (Nasi / Zona 1) ===
  { id: 'nasi_putih', nama: 'Nasi Putih', zona: 'karbohidrat', sinonim: ['nasi', 'nasi putih', 'rice', 'nasi pera', 'nasi pulen'], kalori: 175, protein: 3.0, lemak: 0.1, karbohidrat: 40.6, serat: 0.2, kategori: 'Karbohidrat' },
  { id: 'nasi_merah', nama: 'Nasi Merah', zona: 'karbohidrat', sinonim: ['nasi merah', 'beras merah', 'nasi beras merah'], kalori: 160, protein: 3.5, lemak: 0.6, karbohidrat: 34.0, serat: 2.0, kategori: 'Karbohidrat' },
  { id: 'nasi_jagung', nama: 'Nasi Jagung', zona: 'karbohidrat', sinonim: ['nasi jagung', 'jagung'], kalori: 130, protein: 2.8, lemak: 0.4, karbohidrat: 29.0, serat: 1.2, kategori: 'Karbohidrat' },
  { id: 'kentang', nama: 'Kentang Rebus', zona: 'karbohidrat', sinonim: ['kentang', 'kentang rebus', 'kentang kukus', 'potato'], kalori: 86, protein: 2.0, lemak: 0.1, karbohidrat: 20.1, serat: 1.8, kategori: 'Karbohidrat' },
  { id: 'ubi_jalar', nama: 'Ubi Jalar', zona: 'karbohidrat', sinonim: ['ubi', 'ubi jalar', 'ubi manis', 'sweet potato'], kalori: 86, protein: 1.4, lemak: 0.3, karbohidrat: 20.1, serat: 2.5, kategori: 'Karbohidrat' },
  { id: 'roti', nama: 'Roti Tawar', zona: 'karbohidrat', sinonim: ['roti', 'roti tawar', 'bread'], kalori: 248, protein: 8.0, lemak: 3.3, karbohidrat: 50.0, serat: 1.8, kategori: 'Karbohidrat' },

  // === LAUK HEWANI (Zona 2) ===
  { id: 'ayam_goreng', nama: 'Ayam Goreng', zona: 'lauk_hewani', sinonim: ['ayam goreng', 'fried chicken', 'ayam', 'goreng ayam', 'ayam kremes', 'ayam tepung'], kalori: 307, protein: 22.8, lemak: 23.1, karbohidrat: 0.9, serat: 0, kategori: 'Protein Hewani' },
  { id: 'ayam_bakar', nama: 'Ayam Bakar', zona: 'lauk_hewani', sinonim: ['ayam bakar', 'grilled chicken', 'ayam panggang'], kalori: 200, protein: 24.5, lemak: 11.0, karbohidrat: 1.5, serat: 0, kategori: 'Protein Hewani' },
  { id: 'ikan_goreng', nama: 'Ikan Goreng', zona: 'lauk_hewani', sinonim: ['ikan goreng', 'fried fish', 'ikan', 'goreng ikan', 'ikan lele goreng', 'lele goreng'], kalori: 248, protein: 23.5, lemak: 14.2, karbohidrat: 5.2, serat: 0, kategori: 'Protein Hewani' },
  { id: 'ikan_bakar', nama: 'Ikan Bakar', zona: 'lauk_hewani', sinonim: ['ikan bakar', 'grilled fish', 'ikan panggang'], kalori: 158, protein: 23.5, lemak: 5.0, karbohidrat: 3.0, serat: 0, kategori: 'Protein Hewani' },
  { id: 'telur_rebus', nama: 'Telur Rebus', zona: 'lauk_hewani', sinonim: ['telur', 'telur rebus', 'boiled egg', 'egg', 'telur ayam'], kalori: 154, protein: 12.4, lemak: 10.8, karbohidrat: 0.7, serat: 0, kategori: 'Protein Hewani' },
  { id: 'telur_dadar', nama: 'Telur Dadar', zona: 'lauk_hewani', sinonim: ['telur dadar', 'omelet', 'omelette', 'dadar telur'], kalori: 180, protein: 11.5, lemak: 13.5, karbohidrat: 2.0, serat: 0, kategori: 'Protein Hewani' },
  { id: 'daging_sapi', nama: 'Daging Sapi', zona: 'lauk_hewani', sinonim: ['daging', 'daging sapi', 'beef', 'rendang', 'semur daging', 'empal'], kalori: 271, protein: 18.8, lemak: 21.5, karbohidrat: 0, serat: 0, kategori: 'Protein Hewani' },
  { id: 'bakso', nama: 'Bakso Sapi', zona: 'lauk_hewani', sinonim: ['bakso', 'baso', 'meatball', 'bakso sapi'], kalori: 198, protein: 12.8, lemak: 14.3, karbohidrat: 6.1, serat: 0, kategori: 'Protein Hewani' },
  { id: 'sosis', nama: 'Sosis', zona: 'lauk_hewani', sinonim: ['sosis', 'sausage', 'frankfurter'], kalori: 325, protein: 11.4, lemak: 28.2, karbohidrat: 5.9, serat: 0, kategori: 'Protein Hewani' },
  { id: 'udang_goreng', nama: 'Udang Goreng', zona: 'lauk_hewani', sinonim: ['udang', 'udang goreng', 'shrimp', 'udang tepung'], kalori: 177, protein: 18.0, lemak: 9.0, karbohidrat: 4.0, serat: 0, kategori: 'Protein Hewani' },

  // === LAUK NABATI (Zona 3) ===
  { id: 'tempe_goreng', nama: 'Tempe Goreng', zona: 'lauk_nabati', sinonim: ['tempe', 'tempe goreng', 'tempe bacem', 'goreng tempe', 'tempe mendoan', 'mendoan'], kalori: 241, protein: 14.5, lemak: 14.9, karbohidrat: 11.4, serat: 3.2, kategori: 'Protein Nabati' },
  { id: 'tahu_goreng', nama: 'Tahu Goreng', zona: 'lauk_nabati', sinonim: ['tahu', 'tahu goreng', 'fried tofu', 'tahu bacem', 'tofu'], kalori: 167, protein: 8.1, lemak: 10.6, karbohidrat: 8.4, serat: 0.4, kategori: 'Protein Nabati' },
  { id: 'tahu_kukus', nama: 'Tahu Kukus', zona: 'lauk_nabati', sinonim: ['tahu kukus', 'tahu putih', 'steamed tofu'], kalori: 68, protein: 7.8, lemak: 4.6, karbohidrat: 1.6, serat: 0.1, kategori: 'Protein Nabati' },
  { id: 'kacang_merah', nama: 'Kacang Merah', zona: 'lauk_nabati', sinonim: ['kacang merah', 'red beans', 'kacang'], kalori: 336, protein: 22.1, lemak: 1.7, karbohidrat: 58.0, serat: 15.2, kategori: 'Protein Nabati' },
  { id: 'kacang_tolo', nama: 'Kacang Tolo', zona: 'lauk_nabati', sinonim: ['kacang tolo', 'kacang tunggak', 'cowpea'], kalori: 331, protein: 22.9, lemak: 1.4, karbohidrat: 56.7, serat: 10.5, kategori: 'Protein Nabati' },
  { id: 'oncom', nama: 'Oncom Goreng', zona: 'lauk_nabati', sinonim: ['oncom', 'oncom goreng', 'oncom bakar'], kalori: 174, protein: 10.3, lemak: 5.3, karbohidrat: 21.9, serat: 2.3, kategori: 'Protein Nabati' },

  // === SAYURAN (Zona 4) ===
  { id: 'sayur_bayam', nama: 'Sayur Bayam', zona: 'sayuran', sinonim: ['bayam', 'bayam rebus', 'sayur bayam', 'spinach', 'sup bayam'], kalori: 36, protein: 3.5, lemak: 0.5, karbohidrat: 6.5, serat: 0.8, kategori: 'Sayuran' },
  { id: 'sayur_kangkung', nama: 'Tumis Kangkung', zona: 'sayuran', sinonim: ['kangkung', 'tumis kangkung', 'kangkung tumis', 'oseng kangkung', 'water spinach'], kalori: 42, protein: 3.0, lemak: 1.2, karbohidrat: 5.4, serat: 1.6, kategori: 'Sayuran' },
  { id: 'wortel', nama: 'Wortel Rebus', zona: 'sayuran', sinonim: ['wortel', 'wortel rebus', 'carrot', 'sayur wortel'], kalori: 41, protein: 1.0, lemak: 0.2, karbohidrat: 9.6, serat: 2.8, kategori: 'Sayuran' },
  { id: 'buncis', nama: 'Buncis Rebus', zona: 'sayuran', sinonim: ['buncis', 'buncis rebus', 'green beans', 'sayur buncis'], kalori: 35, protein: 2.4, lemak: 0.3, karbohidrat: 7.0, serat: 3.4, kategori: 'Sayuran' },
  { id: 'kol', nama: 'Kol / Kubis', zona: 'sayuran', sinonim: ['kol', 'kubis', 'cabbage', 'sayur kol', 'lalapan kol'], kalori: 24, protein: 1.4, lemak: 0.2, karbohidrat: 5.3, serat: 2.5, kategori: 'Sayuran' },
  { id: 'brokoli', nama: 'Brokoli Rebus', zona: 'sayuran', sinonim: ['brokoli', 'broccoli', 'sayur brokoli'], kalori: 35, protein: 2.8, lemak: 0.4, karbohidrat: 7.2, serat: 2.6, kategori: 'Sayuran' },
  { id: 'labu_siam', nama: 'Labu Siam', zona: 'sayuran', sinonim: ['labu siam', 'chayote', 'sayur labu'], kalori: 28, protein: 0.8, lemak: 0.1, karbohidrat: 6.5, serat: 1.7, kategori: 'Sayuran' },
  { id: 'terong', nama: 'Terong', zona: 'sayuran', sinonim: ['terong', 'terung', 'eggplant', 'aubergine', 'sayur terong'], kalori: 24, protein: 1.1, lemak: 0.2, karbohidrat: 5.7, serat: 3.0, kategori: 'Sayuran' },
  { id: 'kacang_panjang', nama: 'Kacang Panjang', zona: 'sayuran', sinonim: ['kacang panjang', 'long beans', 'sayur kacang panjang'], kalori: 44, protein: 2.8, lemak: 0.4, karbohidrat: 7.8, serat: 2.9, kategori: 'Sayuran' },
  { id: 'tauge', nama: 'Tauge', zona: 'sayuran', sinonim: ['tauge', 'toge', 'bean sprouts', 'kecambah'], kalori: 30, protein: 3.2, lemak: 0.4, karbohidrat: 4.1, serat: 1.3, kategori: 'Sayuran' },
  { id: 'tumis_campur', nama: 'Tumis Sayur Campur', zona: 'sayuran', sinonim: ['tumis sayur', 'sayur tumis', 'oseng sayur', 'sayur campur', 'stir fry vegetables', 'sayur oseng'], kalori: 50, protein: 2.0, lemak: 2.0, karbohidrat: 7.0, serat: 2.0, kategori: 'Sayuran' },

  // === BUAH (Zona 5) ===
  { id: 'pisang', nama: 'Pisang', zona: 'buah', sinonim: ['pisang', 'banana', 'pisang ambon', 'pisang raja', 'pisang goreng'], kalori: 99, protein: 1.2, lemak: 0.2, karbohidrat: 25.8, serat: 2.6, kategori: 'Buah' },
  { id: 'jeruk', nama: 'Jeruk', zona: 'buah', sinonim: ['jeruk', 'orange', 'jeruk manis', 'jeruk siam', 'mandarin'], kalori: 45, protein: 0.9, lemak: 0.2, karbohidrat: 11.2, serat: 2.4, kategori: 'Buah' },
  { id: 'semangka', nama: 'Semangka', zona: 'buah', sinonim: ['semangka', 'watermelon', 'melon air'], kalori: 28, protein: 0.5, lemak: 0.1, karbohidrat: 7.2, serat: 0.4, kategori: 'Buah' },
  { id: 'melon', nama: 'Melon', zona: 'buah', sinonim: ['melon', 'muskmelon', 'cantaloupe'], kalori: 35, protein: 0.9, lemak: 0.2, karbohidrat: 8.2, serat: 0.9, kategori: 'Buah' },
  { id: 'pepaya', nama: 'Pepaya', zona: 'buah', sinonim: ['pepaya', 'papaya', 'buah pepaya'], kalori: 46, protein: 0.5, lemak: 0.1, karbohidrat: 12.2, serat: 1.8, kategori: 'Buah' },
  { id: 'apel', nama: 'Apel', zona: 'buah', sinonim: ['apel', 'apple'], kalori: 58, protein: 0.3, lemak: 0.4, karbohidrat: 14.9, serat: 2.4, kategori: 'Buah' },
  { id: 'mangga', nama: 'Mangga', zona: 'buah', sinonim: ['mangga', 'mango', 'buah mangga'], kalori: 65, protein: 0.4, lemak: 0.1, karbohidrat: 17.0, serat: 1.6, kategori: 'Buah' },
  { id: 'pear', nama: 'Pir / Pear', zona: 'buah', sinonim: ['pir', 'pear', 'buah pir'], kalori: 57, protein: 0.4, lemak: 0.1, karbohidrat: 15.3, serat: 3.1, kategori: 'Buah' },
  { id: 'anggur', nama: 'Anggur', zona: 'buah', sinonim: ['anggur', 'grape', 'grapes'], kalori: 69, protein: 0.7, lemak: 0.2, karbohidrat: 18.1, serat: 0.9, kategori: 'Buah' },
  { id: 'kiwi', nama: 'Kiwi', zona: 'buah', sinonim: ['kiwi', 'kiwifruit'], kalori: 61, protein: 1.1, lemak: 0.5, karbohidrat: 14.7, serat: 3.0, kategori: 'Buah' },
];

/**
 * Standar kecukupan gizi per porsi MBG (Isi Piringku Kemenkes)
 * Referensi: Pedoman Gizi Seimbang 2014 & Standar MBG BGN 2024
 */
export const standardGiziMBG = {
  kalori: { min: 500, ideal: 600, max: 700, satuan: 'kkal' },
  protein: { min: 15, ideal: 20, max: 30, satuan: 'g' },
  lemak: { min: 10, ideal: 15, max: 25, satuan: 'g' },
  karbohidrat: { min: 70, ideal: 90, max: 120, satuan: 'g' },
  serat: { min: 5, ideal: 8, max: 15, satuan: 'g' },
};

/**
 * Zona kompartemen omprengan MBG
 */
export const zonaOmprengan = [
  { id: 1, kode: 'zona1', nama: 'Nasi / Sumber Karbohidrat', isi: 'Zona 1', warna: '#f59e0b', icon: '🍚', zonaDb: 'karbohidrat' },
  { id: 2, kode: 'zona2', nama: 'Lauk Hewani', isi: 'Zona 2', warna: '#ef4444', icon: '🍗', zonaDb: 'lauk_hewani' },
  { id: 3, kode: 'zona3', nama: 'Lauk Nabati', isi: 'Zona 3', warna: '#8b5cf6', icon: '🥚', zonaDb: 'lauk_nabati' },
  { id: 4, kode: 'zona4', nama: 'Sayuran', isi: 'Zona 4', warna: '#22d3a0', icon: '🥦', zonaDb: 'sayuran' },
  { id: 5, kode: 'zona5', nama: 'Buah', isi: 'Zona 5', warna: '#3b82f6', icon: '🍌', zonaDb: 'buah' },
];

/**
 * Fuzzy matching: cari makanan dalam database TKPI berdasarkan nama
 */
export function cariMakananTKPI(namaMakanan) {
  if (!namaMakanan) return null;
  const query = namaMakanan.toLowerCase().trim();

  // Exact match pada nama utama
  let found = tkpiDatabase.find(m => m.nama.toLowerCase() === query);
  if (found) return found;

  // Match pada sinonim
  found = tkpiDatabase.find(m =>
    m.sinonim.some(s => s.toLowerCase() === query)
  );
  if (found) return found;

  // Partial match (nama mengandung query atau query mengandung nama)
  found = tkpiDatabase.find(m =>
    m.nama.toLowerCase().includes(query) ||
    query.includes(m.nama.toLowerCase().split(' ')[0]) ||
    m.sinonim.some(s => s.toLowerCase().includes(query) || query.includes(s.toLowerCase()))
  );
  if (found) return found;

  return null;
}

/**
 * Hitung skor gizi porsi (0-100)
 * Menilai seberapa dekat porsi dengan standar ideal MBG
 */
export function hitungSkorGizi(giziTotal) {
  const std = standardGiziMBG;
  let totalSkor = 0;
  let bobotTotal = 0;

  const kriteria = [
    { key: 'kalori', bobot: 30 },
    { key: 'protein', bobot: 30 },
    { key: 'lemak', bobot: 15 },
    { key: 'karbohidrat', bobot: 15 },
    { key: 'serat', bobot: 10 },
  ];

  for (const { key, bobot } of kriteria) {
    const nilai = giziTotal[key] || 0;
    const { min, ideal, max } = std[key];

    let skor = 0;
    if (nilai >= min && nilai <= max) {
      // Dalam rentang: skor proporsional, maksimal saat di ideal
      const distFromIdeal = Math.abs(nilai - ideal);
      const rangeHalf = Math.max(ideal - min, max - ideal);
      skor = 100 * (1 - distFromIdeal / rangeHalf);
      skor = Math.max(50, skor); // minimal 50 jika masih dalam range
    } else if (nilai < min) {
      skor = Math.max(0, (nilai / min) * 50); // kurang dari min
    } else {
      skor = Math.max(0, 50 - ((nilai - max) / max) * 50); // melebihi max
    }

    totalSkor += skor * bobot;
    bobotTotal += bobot;
  }

  const skorAkhir = totalSkor / bobotTotal;
  return Math.round(Math.min(100, Math.max(0, skorAkhir)));
}

/**
 * Interpretasi skor gizi
 */
export function interpretasiSkor(skor) {
  if (skor >= 80) return { label: 'Baik', warna: '#22d3a0', badge: 'badge-green', keterangan: 'Porsi memenuhi standar gizi MBG dengan sangat baik.' };
  if (skor >= 60) return { label: 'Cukup', warna: '#f59e0b', badge: 'badge-yellow', keterangan: 'Porsi cukup memenuhi standar, ada ruang perbaikan.' };
  return { label: 'Perlu Perbaikan', warna: '#ef4444', badge: 'badge-red', keterangan: 'Porsi belum memenuhi standar gizi MBG. Perlu penyesuaian.' };
}
