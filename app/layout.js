import './globals.css';

export const metadata = {
  title: 'NilaiGizi MBG — Platform Penilai Gizi AI untuk Program Makan Bergizi Gratis',
  description:
    'Sistem AI Computer Vision untuk menilai kualitas gizi porsi MBG secara otomatis. Identifikasi makanan, kalkulasi nilai gizi, dan skor kepatuhan standar Isi Piringku.',
  keywords: 'gizi, MBG, makan bergizi gratis, AI, computer vision, TKPI, skor gizi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
