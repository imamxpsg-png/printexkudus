// app/info/cek-order/page.tsx
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const STAGES = ['Diproses CS', 'Proses Fedar', 'Proses Press', 'Hasil Akhir'];

type OrderResult = {
  order_code: string;
  customer_name: string;
  status: string;
  notes: string | null;
  result_photo_url: string | null;
  updated_at: string;
};

export default function CekStatusOrderPage() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<OrderResult | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setNotFound(false);
    setResult(null);

    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('order_code', code.trim().toUpperCase())
      .single();

    setLoading(false);
    if (!data) {
      setNotFound(true);
      return;
    }
    setResult(data);
  }

  const currentIndex = result ? STAGES.indexOf(result.status) : -1;

  return (
    <div className="max-w-3xl mx-auto px-5 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Cek Status Order</h1>
        <p className="text-sm text-neutral-500">
          Masukkan kode order untuk melihat tahapan pengerjaan dan foto hasil akhir.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Masukkan kode order (misal: ORD-001)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="flex-1 border border-neutral-300 px-3 py-2 text-sm uppercase"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-neutral-950 text-white px-5 py-2 text-sm font-medium"
        >
          {loading ? 'Mencari...' : 'Cek'}
        </button>
      </form>

      {notFound && (
        <p className="text-sm text-red-600">Kode order tidak ditemukan.</p>
      )}

      {result && (
        <div className="border border-neutral-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4">
            <div>
              <p className="text-xs text-neutral-400">Kode Order</p>
              <p className="font-bold text-lg text-neutral-900">{result.order_code}</p>
              <p className="text-sm text-neutral-600">{result.customer_name}</p>
            </div>
            <span className="px-3 py-1 text-xs font-semibold bg-neutral-900 text-white">
              {result.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STAGES.map((stage, idx) => {
              const done = idx <= currentIndex;
              return (
                <div
                  key={stage}
                  className={`border p-3 text-xs font-medium ${
                    done
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-400'
                  }`}
                >
                  {idx + 1}. {stage}
                </div>
              );
            })}
          </div>

          {result.notes && (
            <p className="text-sm text-neutral-700">Catatan: {result.notes}</p>
          )}

          {result.result_photo_url && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                Foto Hasil Akhir
              </p>
              <img
                src={result.result_photo_url}
                alt={`Hasil akhir ${result.order_code}`}
                className="w-full max-h-96 object-contain border border-neutral-200 bg-neutral-50"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
