'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const LOGO_URL = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjMgqlHtHfwspWwapNnhwFK-9A1a5945nSWl9-7Mb_OA&s=10';

const menus = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Produk', href: '/produk' },
  { label: 'Layanan', href: '/layanan' },
  { label: 'Aktivitas', href: '/aktivitas' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="cmyk-bar w-full" />
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={LOGO_URL}
            alt="Logo Printex Kudus"
            className="w-9 h-9 object-contain rounded-sm"
          />
          <div className="leading-none">
            <p className="font-black text-lg tracking-tight text-neutral-900">
              PRINTEX <span className="font-medium text-neutral-500">KUDUS</span>
            </p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mt-0.5">
              by Amazink
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {menus.map((m) => {
            const active = pathname === m.href;
            return (
              <Link
                key={m.href}
                href={m.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-neutral-950 font-semibold underline decoration-[#EC008C] decoration-2 underline-offset-8'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {m.label}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-neutral-800"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-5 py-4 space-y-3">
          {menus.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              onClick={() => setOpen(false)}
              className={`block text-sm font-medium ${
                pathname === m.href ? 'text-[#EC008C] font-semibold' : 'text-neutral-700'
              }`}
            >
              {m.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}