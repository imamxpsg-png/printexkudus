'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AktivitasPage() {
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    supabase
      .from('activities')
      .select('*')
      .order('activity_date', { ascending: false })
      .then(({ data }) => {
        if (data) setActivities(data);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 py-16">
      <div className="border-b border-neutral-200 pb-6 mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mb-1">
          Dokumentasi
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
          Album Aktivitas
        </h1>
        <p className="text-sm text-neutral-600 mt-1">
          Kegiatan harian karyawan dan siswa PKL di Printex Kudus.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((item) => (
          <figure
            key={item.id}
            className="bg-white border border-neutral-200 rounded-sm overflow-hidden"
          >
            <div className="h-56 bg-neutral-100">
              <img
                src={item.image_url || 'https://placehold.co/600x400?text=Aktivitas'}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="p-5">
              <span className="text-[11px] font-mono text-neutral-400">
                {item.activity_date}
              </span>
              <h2 className="font-bold text-neutral-900 mt-1">{item.title}</h2>
              <p className="text-sm text-neutral-600 mt-1">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}