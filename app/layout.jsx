import './globals.css';

export const metadata = {
  title: 'HKDSE Physics: Transformer Academy',
  description: 'Interactive learning web app for HKDSE Physics – Transformer topic with bilingual support, simulation lab, and exam practice.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-HK">
      <body>{children}</body>
    </html>
  );
}
