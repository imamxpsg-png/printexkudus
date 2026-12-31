'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { MessageCircle, Send } from 'lucide-react';

export default function LayananPage() {
  const [settings, setSettings] = useState<any>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    supabase.from('site_settings').select('*').eq('id', 1).single().then(({ data }) => {
      if (data) setSettings(data);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase
      .from('service_messages')
      .insert([{ sender_name: name, phone, message }]);

    if (!error) {
      setStatus('Pesan Anda berhasil terkirim.');
      setName('');
      setPhone('');
      setMessage('');
    } else {
      setStatus('Gagal mengirim pesan. Silakan coba lagi.');
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <div className="border-b border-neutral-200 pb-6 mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#F5C400] mb-1">
          Layanan & Aduan
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
          Hubungi Printex Kudus
        </h1>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-7 bg-white border border-neutral-200 p-7 rounded-sm">
          <h2 className="font-bold text-lg mb-4">Form Kritik, Saran & Aduan</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-neutral-900"
            />
            <input
              type="text"
              placeholder="Nomor WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-neutral-900"
            />
            <textarea
              required
              rows={5}
              placeholder="Tulis pesan, aduan, atau kritik Anda..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-neutral-900"
            />
            <button
              type="submit"
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold py-3 rounded-sm flex items-center justify-center gap-2 transition"
            >
              <Send size={16} /> Kirim Pesan
            </button>
            {status && <p className="text-xs font-semibold text-neutral-800">{status}</p>}
          </form>
        </div>

        <div className="md:col-span-5 space-y-4">
          <div className="bg-white border border-neutral-200 border-l-4 border-l-[#00AEEF] p-6 rounded-sm">
            <h3 className="font-bold text-neutral-900">WhatsApp Customer Service</h3>
            <p className="text-xs text-neutral-600 mt-1 mb-4">
              Untuk konsultasi order, file desain, dan informasi stok.
            </p>
            <a
              href={settings?.wa_cs ? `https://wa.me/${settings.wa_cs}` : '#'}
              target="_blank"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-[#00AEEF] text-white text-xs font-bold px-4 py-2.5 rounded-sm transition"
            >
              <MessageCircle size={16} /> Chat CS
            </a>
          </div>

          <div className="bg-white border border-neutral-200 border-l-4 border-l-[#EC008C] p-6 rounded-sm">
            <h3 className="font-bold text-neutral-900">WhatsApp Admin</h3>
            <p className="text-xs text-neutral-600 mt-1 mb-4">
              Untuk kerja sama, konfirmasi PKL, atau aduan prioritas.
            </p>
            <a
              href={settings?.wa_admin ? `https://wa.me/${settings.wa_admin}` : '#'}
              target="_blank"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-[#EC008C] text-white text-xs font-bold px-4 py-2.5 rounded-sm transition"
            >
              <MessageCircle size={16} /> Chat Admin
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}