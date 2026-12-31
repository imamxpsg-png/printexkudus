'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import MediaPreview from '@/components/MediaPreview';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

function getEmbedUrl(url: string) {
  if (!url) return '';
  if (url.includes('youtube.com/watch?v=')) {
    const id = url.split('v=')[1]?.split('&')[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0`;
  }
  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1]?.split('?')[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0`;
  }
  return url;
}

export default function HomePage() {
  const [settings, setSettings] = useState<any>(null);
  const [slides, setSlides] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    async function load() {
      const { data: s } = await supabase.from('site_settings').select('*').eq('id', 1).single();
      const { data: sl } = await supabase.from('home_slides').select('*').order('sort_order', { ascending: true });
      if (s) setSettings(s);
      if (sl) setSlides(sl);
    }
    load();
  }, []);

  const next = () => setCurrent((p) => (p + 1) % (slides.length || 1));
  const prev = () => setCurrent((p) => (p - 1 + (slides.length || 1)) % (slides.length || 1));

  const activeSlide = slides[current];

  return (
    <div>
      {/* SLIDE 1: Hero Video */}
      <section className="relative h-[82vh] bg-neutral-950 flex items-center justify-center overflow-hidden border-b border-neutral-800">
        {settings?.video_url && (
          <iframe
            src={getEmbedUrl(settings.video_url)}
            className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none scale-125"
            allow="autoplay; encrypted-media"
            title="Video Background"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3 py-1 rounded-sm text-xs tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF]" />
            Digital Printing • Kudus
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5">
            {settings?.welcome_title || 'Selamat Datang di Printex Kudus'}
          </h1>
          <p className="text-base md:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            {settings?.welcome_subtitle ||
              'Layanan DTF Sablon, Cetak Kertas Fedar, dan Press Sublim dengan standar warna akurat dari Amazink.'}
          </p>
        </div>
      </section>

      {/* SLIDE 2: Carousel Slide (Foto atau Video di Samping) */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#EC008C] mb-1">
              Proses & Kapasitas
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900">
              Keunggulan Printex Kudus
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 border border-neutral-300 bg-white hover:border-neutral-900 flex items-center justify-center rounded-sm transition"
              aria-label="Sebelumnya"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 border border-neutral-300 bg-white hover:border-neutral-900 flex items-center justify-center rounded-sm transition"
              aria-label="Berikutnya"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {slides.length > 0 && activeSlide ? (
          <div className="grid md:grid-cols-12 border border-neutral-200 bg-white rounded-sm overflow-hidden">
            <div className="md:col-span-6 h-72 md:h-[420px] bg-neutral-100 border-b md:border-b-0 md:border-r border-neutral-200">
              <MediaPreview
                url={activeSlide.media_url || activeSlide.image_url}
                type={activeSlide.media_type}
                alt={activeSlide.title}
                controls
              />
            </div>
            <div className="md:col-span-6 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-mono font-bold text-[#00AEEF] border-b-2 border-[#00AEEF] pb-1 mb-6">
                  0{current + 1} / 0{slides.length}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
                  {activeSlide.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {activeSlide.description}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-8">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-1.5 transition-all rounded-sm ${
                      idx === current ? 'w-8 bg-neutral-900' : 'w-3 bg-neutral-300'
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-dashed border-neutral-300 p-12 text-center text-neutral-500 text-sm">
            Belum ada slide. Tambahkan melalui halaman admin.
          </div>
        )}
      </section>

      {/* SLIDE 3: Media Sosial */}
      <section className="border-t border-neutral-200 bg-white py-20 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mb-1">
              Terhubung
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900">
              Media Sosial Printex Kudus
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'TikTok', color: 'border-t-neutral-900', url: settings?.tiktok_url || '#' },
              { name: 'Instagram', color: 'border-t-[#EC008C]', url: settings?.ig_url || '#' },
              { name: 'YouTube', color: 'border-t-[#F5C400]', url: settings?.yt_url || '#' },
              {
                name: 'WhatsApp',
                color: 'border-t-[#00AEEF]',
                url: settings?.wa_cs ? `https://wa.me/${settings.wa_cs}` : '#',
              },
            ].map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className={`border border-neutral-200 border-t-4 ${soc.color} p-6 bg-[#FAFAFA] hover:bg-white transition flex items-center justify-between group rounded-sm`}
              >
                <span className="font-bold text-lg text-neutral-900">{soc.name}</span>
                <ArrowUpRight
                  size={20}
                  className="text-neutral-400 group-hover:text-neutral-900 transition"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}