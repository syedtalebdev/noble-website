import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QueryPopup from '@/components/QueryPopup';

export const metadata: Metadata = {
  title: 'Noble Group of Schools — Where Every Child Shines',
  description:
    'Noble Group of Schools is a premier SSC-affiliated institution committed to academic excellence, character building, and innovative learning. Admissions open for 2026–27.',
  keywords: [
    'Noble Group of Schools',
    'best SSC school',
    'SSC school admission',
    'Maharashtra State Board school',
    'top school admissions 2026',
    'pre-primary school',
    'HSC science commerce arts',
  ],
  openGraph: {
    title: 'Noble Group of Schools — Where Every Child Shines',
    description:
      'Premier SSC-affiliated institution. World-class faculty, modern campus, holistic education. Admissions open.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <QueryPopup />
      </body>
    </html>
  );
}
