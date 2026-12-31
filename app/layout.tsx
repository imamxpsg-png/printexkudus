import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Printex Kudus — Digital Printing by Amazink',
  description: 'DTF Sablon, Cetak Kertas Fedar, dan Press Sublim di Kudus.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.className} min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-neutral-950 text-neutral-400 text-xs py-6 px-5">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
            <p>© 2026 Printex Kudus by Amazink.</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00AEEF]" />
              <span className="w-2 h-2 rounded-full bg-[#EC008C]" />
              <span className="w-2 h-2 rounded-full bg-[#F5C400]" />
              <span className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}