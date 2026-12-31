'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isInfoActive =
    pathname?.startsWith('/info/pengumuman') ||
    pathname?.startsWith('/info/cek-order');

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="cmyk-bar w-full" />
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-bold text-neutral-900">
          <span>Printex Kudus</span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className={pathname === '/' ? 'text-neutral-950 font-semibold' : 'text-neutral-600 hover:text-neutral-950'}
          >
            Beranda
          </Link>
          <Link
            href="/tentang"
            className={pathname?.startsWith('/tentang') ? 'text-neutral-950 font-semibold' : 'text-neutral-600 hover:text-neutral-950'}
          >
            Tentang
          </Link>
          <Link
            href="/produk"
            className={pathname?.startsWith('/produk') ? 'text-neutral-950 font-semibold' : 'text-neutral-600 hover:text-neutral-950'}
          >
            Produk
          </Link>
          <Link
            href="/layanan"
            className={pathname?.startsWith('/layanan') ? 'text-neutral-950 font-semibold' : 'text-neutral-600 hover:text-neutral-950'}
          >
            Layanan
          </Link>
          <Link
            href="/aktivitas"
            className={pathname?.startsWith('/aktivitas') ? 'text-neutral-950 font-semibold' : 'text-neutral-600 hover:text-neutral-950'}
          >
            Aktivitas
          </Link>

          {/* Dropdown Info di sebelah Aktivitas */}
          <div
            className="relative"
            onMouseEnter={() => setInfoOpen(true)}
            onMouseLeave={() => setInfoOpen(false)}
          >
            <button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              aria-expanded={infoOpen}
              className={`inline-flex items-center gap-1 py-2 ${
                isInfoActive
                  ? 'text-neutral-950 font-semibold'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <span>Info</span>
              <span className="text-xs">▾</span>
            </button>

            {infoOpen && (
              <div className="absolute left-0 top-full w-52 bg-white border border-neutral-200 shadow-md py-1 z-50">
                <Link
                  href="/info/pengumuman"
                  onClick={() => setInfoOpen(false)}
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  Pengumuman
                </Link>
                <Link
                  href="/info/cek-order"
                  onClick={() => setInfoOpen(false)}
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  Cek Status Order
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/proses"
            className={pathname?.startsWith('/proses') ? 'text-neutral-950 font-semibold' : 'text-neutral-600 hover:text-neutral-950'}
          >
            Proses
          </Link>
        </nav>

        {/* Tombol Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden px-3 py-1.5 border border-neutral-300 text-sm text-neutral-800"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-5 py-3 space-y-2 text-sm">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1.5 text-neutral-700">
            Beranda
          </Link>
          <Link href="/tentang" onClick={() => setMobileOpen(false)} className="block py-1.5 text-neutral-700">
            Tentang
          </Link>
          <Link href="/produk" onClick={() => setMobileOpen(false)} className="block py-1.5 text-neutral-700">
            Produk
          </Link>
          <Link href="/layanan" onClick={() => setMobileOpen(false)} className="block py-1.5 text-neutral-700">
            Layanan
          </Link>
          <Link href="/aktivitas" onClick={() => setMobileOpen(false)} className="block py-1.5 text-neutral-700">
            Aktivitas
          </Link>

          <div className="pt-1 border-t border-neutral-100">
            <div className="py-1 font-semibold text-neutral-900">Info</div>
            <Link
              href="/info/pengumuman"
              onClick={() => setMobileOpen(false)}
              className="block pl-3 py-1 text-neutral-700"
            >
              Pengumuman
            </Link>
            <Link
              href="/info/cek-order"
              onClick={() => setMobileOpen(false)}
              className="block pl-3 py-1 text-neutral-700"
            >
              Cek Status Order
            </Link>
          </div>

          <Link href="/proses" onClick={() => setMobileOpen(false)} className="block py-1.5 text-neutral-700">
            Proses
          </Link>
        </div>
      )}
    </header>
  );
}
