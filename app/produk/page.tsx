'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { X } from 'lucide-react';

export default function ProdukPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [filter, setFilter] = useState('Semua');
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    supabase.from('products').select('*').then(({ data }) => {
      if (data) setProducts(data);
    });
  }, []);

  const categories = ['Semua', 'DTF', 'Kain', 'Kaos', 'Warna'];
  const filtered = filter === 'Semua' ? products : products.filter((p) => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-5 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-200 pb-6 mb-10 gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#EC008C] mb-1">
            Katalog
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
            Produk & Bahan
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold border rounded-sm transition ${
                filter === cat
                  ? 'bg-neutral-900 text-white border-neutral-900'
                  : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelected(item)}
            className="bg-white border border-neutral-200 rounded-sm overflow-hidden cursor-pointer hover:border-neutral-900 transition"
          >
            <div className="aspect-square bg-neutral-100">
              <img
                src={item.image_url || 'https://placehold.co/400x400?text=Produk'}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#00AEEF]">
                {item.category}
              </span>
              <h3 className="font-bold text-sm text-neutral-900 truncate mt-0.5">{item.name}</h3>
              <p className="text-sm font-medium text-neutral-600 mt-1">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 max-w-xl w-full max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="relative h-72 bg-neutral-100">
              <img
                src={selected.image_url || 'https://placehold.co/600x400?text=Produk'}
                alt={selected.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-white border border-neutral-200 p-2 rounded-sm"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-7 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#EC008C]">
                {selected.category}
              </span>
              <h2 className="text-2xl font-extrabold text-neutral-900">{selected.name}</h2>
              <p className="text-lg font-bold text-neutral-900">{selected.price}</p>
              <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line pt-2 border-t border-neutral-200">
                {selected.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}