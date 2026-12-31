'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { X } from 'lucide-react';

export default function TentangPage() {
  const [divisions, setDivisions] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    supabase.from('divisions').select('*').then(({ data }) => {
      if (data) setDivisions(data);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 py-16">
      <div className="mb-12 border-b border-neutral-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mb-1">
          Divisi Kerja
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
          Tentang Printex Kudus
        </h1>
        <p className="text-neutral-600 mt-2 text-sm">
          Klik salah satu divisi untuk membaca artikel penjelasan dan melihat foto prosesnya.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {divisions.map((item, i) => {
          const accents = ['bg-[#00AEEF]', 'bg-[#EC008C]', 'bg-[#F5C400]', 'bg-neutral-900'];
          return (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className="bg-white border border-neutral-200 rounded-sm overflow-hidden cursor-pointer hover:border-neutral-900 transition group"
            >
              <div className="h-52 bg-neutral-100 overflow-hidden">
                <img
                  src={item.image_url || 'https://placehold.co/600x400?text=Divisi'}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-2 h-2 rounded-full ${accents[i % accents.length]}`} />
                  <span className="text-[11px] font-mono uppercase text-neutral-500">
                    Divisi 0{i + 1}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-neutral-900 mb-1">{item.name}</h2>
                <p className="text-sm text-neutral-600 line-clamp-2">{item.short_desc}</p>
              </div>
            </article>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="relative h-64 bg-neutral-100">
              <img
                src={selected.image_url || 'https://placehold.co/800x500?text=Divisi'}
                alt={selected.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-white border border-neutral-200 p-2 rounded-sm hover:bg-neutral-100"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-8 space-y-4">
              <h2 className="text-2xl font-extrabold text-neutral-900">{selected.name}</h2>
              <p className="text-neutral-700 leading-relaxed whitespace-pre-line">
                {selected.full_article || selected.short_desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}