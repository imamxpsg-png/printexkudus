'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const menus = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Produk', href: '/produk' },
  { label: 'Layanan', href: '/layanan' },
  { label: 'Aktivitas', href: '/aktivitas' },
];

const infoItems = [
  { label: 'Pengumuman', href: '/info/pengumuman' },
  { label: 'Cek Status Order', href: '/info/cek-order' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState('');

  useEffect(() => {
    supabase
      .from('site_settings')
      .select('logo_url')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data?.logo_url) setLogoUrl(data.logo_url);
      });
  }, []);

  if (pathname.startsWith('/admin') || pathname.startsWith('/proses')) return null;

  const isInfoActive = pathname.startsWith('/info');

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="cmyk-bar w-full" />
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="Logo Printex Kudus"
              className="w-9 h-9 object-contain rounded-sm"
            />
          ) : (
            <div className="flex items-center gap-1">
              <span className="w-2 h-6 bg-[#00AEEF] rounded-[1px]" />
              <span className="w-2 h-6 bg-[#EC008C] rounded-[1px]" />
              <span className="w-2 h-6 bg-[#F5C400] rounded-[1px]" />
              <span className="w-2 h-6 bg-[#111111] rounded-[1px]" />
            </div>
          )}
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

          <div className="relative">
            <button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                isInfoActive
                  ? 'text-neutral-950 font-semibold underline decoration-[#EC008C] decoration-2 underline-offset-8'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <span>Info</span>
              <ChevronDown size={16} />
            </button>

            {infoOpen && (
              <div
                onMouseLeave={() => setInfoOpen(false)}
                className="absolute right-0 mt-2 w-48 rounded-md border border-neutral-200 bg-white py-1.5 shadow-md"
              >
                {infoItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setInfoOpen(false)}
                    className={`block px-4 py-2 text-sm ${
                      pathname === item.href
                        ? 'bg-neutral-100 font-semibold text-[#EC008C]'
                        : 'text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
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
          <div className="pt-2 border-t border-neutral-100 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Info
            </p>
            {infoItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block pl-2 text-sm font-medium ${
                  pathname === item.href ? 'text-[#EC008C] font-semibold' : 'text-neutral-700'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
