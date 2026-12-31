'use client';

import { useEffect, useState } from 'react';
import { supabase, uploadMedia } from '@/lib/supabase';
import MediaPreview from '@/components/MediaPreview';
import { Trash2, LogOut, Plus, Pencil, X } from 'lucide-react';

type TabKey = 'beranda' | 'slides' | 'tentang' | 'produk' | 'pesan' | 'aktivitas';

export default function AdminPage() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [uploading, setUploading] = useState(false);

  const [tab, setTab] = useState<TabKey>('beranda');
  const [settings, setSettings] = useState<any>({});
  const [slides, setSlides] = useState<any[]>([]);
  const [divisions, setDivisions] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  // State form tambah & edit Slide
  const [slideForm, setSlideForm] = useState({
    id: null as number | null,
    title: '',
    description: '',
    media_type: 'image',
    media_url: '',
    image_url: '',
    sort_order: 0,
  });

  // State form tambah & edit Divisi
  const [divForm, setDivForm] = useState({
    id: null as number | null,
    name: '',
    short_desc: '',
    full_article: '',
    media_type: 'image',
    media_url: '',
    image_url: '',
  });

  // State form tambah & edit Produk
  const [prodForm, setProdForm] = useState({
    id: null as number | null,
    name: '',
    category: 'DTF',
    price: '',
    description: '',
    media_type: 'image',
    media_url: '',
    image_url: '',
  });

  // State form tambah & edit Aktivitas
  const [actForm, setActForm] = useState({
    id: null as number | null,
    title: '',
    caption: '',
    media_type: 'image',
    media_url: '',
    image_url: '',
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setLoggedIn(true);
        loadAll();
      }
      setCheckingSession(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoggedIn(!!session);
      if (session) loadAll();
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setErrorMsg('Email atau password admin salah.');
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setLoggedIn(false);
  }

  async function loadAll() {
    const [s, sl, d, p, m, a] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).single(),
      supabase.from('home_slides').select('*').order('sort_order', { ascending: true }),
      supabase.from('divisions').select('*').order('id', { ascending: true }),
      supabase.from('products').select('*').order('id', { ascending: true }),
      supabase.from('service_messages').select('*').order('created_at', { ascending: false }),
      supabase.from('activities').select('*').order('activity_date', { ascending: false }),
    ]);
    if (s.data) setSettings(s.data);
    if (sl.data) setSlides(sl.data);
    if (d.data) setDivisions(d.data);
    if (p.data) setProducts(p.data);
    if (m.data) setMessages(m.data);
    if (a.data) setActivities(a.data);
  }

  async function handleMediaChange(
    e: React.ChangeEvent<HTMLInputElement>,
    onDone: (payload: { url: string; mediaType: 'image' | 'video' }) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMedia(file);
    setUploading(false);
    if (res) {
      onDone(res);
    } else {
      alert('Gagal mengunggah file. Pastikan bucket printex-media dan policy auth sudah aktif.');
    }
  }

  // --- CRUD SLIDES ---
  async function saveSlide(e: React.FormEvent) {
    e.preventDefault();
    const url = slideForm.media_url || slideForm.image_url;
    const payload = {
      title: slideForm.title,
      description: slideForm.description,
      media_type: slideForm.media_type,
      media_url: url,
      image_url: url,
      sort_order: Number(slideForm.sort_order) || slides.length + 1,
    };

    if (slideForm.id) {
      await supabase.from('home_slides').update(payload).eq('id', slideForm.id);
    } else {
      await supabase.from('home_slides').insert([payload]);
    }

    setSlideForm({
      id: null,
      title: '',
      description: '',
      media_type: 'image',
      media_url: '',
      image_url: '',
      sort_order: 0,
    });
    loadAll();
  }

  // --- CRUD DIVISIONS ---
  async function saveDivision(e: React.FormEvent) {
    e.preventDefault();
    const url = divForm.media_url || divForm.image_url;
    const payload = {
      name: divForm.name,
      short_desc: divForm.short_desc,
      full_article: divForm.full_article,
      media_type: divForm.media_type,
      media_url: url,
      image_url: url,
    };

    if (divForm.id) {
      await supabase.from('divisions').update(payload).eq('id', divForm.id);
    } else {
      await supabase.from('divisions').insert([payload]);
    }

    setDivForm({
      id: null,
      name: '',
      short_desc: '',
      full_article: '',
      media_type: 'image',
      media_url: '',
      image_url: '',
    });
    loadAll();
  }

  // --- CRUD PRODUCTS ---
  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    const url = prodForm.media_url || prodForm.image_url;
    const payload = {
      name: prodForm.name,
      category: prodForm.category,
      price: prodForm.price,
      description: prodForm.description,
      media_type: prodForm.media_type,
      media_url: url,
      image_url: url,
    };

    if (prodForm.id) {
      await supabase.from('products').update(payload).eq('id', prodForm.id);
    } else {
      await supabase.from('products').insert([payload]);
    }

    setProdForm({
      id: null,
      name: '',
      category: 'DTF',
      price: '',
      description: '',
      media_type: 'image',
      media_url: '',
      image_url: '',
    });
    loadAll();
  }

  // --- CRUD ACTIVITIES ---
  async function saveActivity(e: React.FormEvent) {
    e.preventDefault();
    const url = actForm.media_url || actForm.image_url;
    const payload = {
      title: actForm.title,
      caption: actForm.caption,
      media_type: actForm.media_type,
      media_url: url,
      image_url: url,
    };

    if (actForm.id) {
      await supabase.from('activities').update(payload).eq('id', actForm.id);
    } else {
      await supabase.from('activities').insert([payload]);
    }

    setActForm({
      id: null,
      title: '',
      caption: '',
      media_type: 'image',
      media_url: '',
      image_url: '',
    });
    loadAll();
  }

  if (checkingSession) {
    return <div className="min-h-screen flex items-center justify-center text-sm">Memeriksa sesi...</div>;
  }

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white border border-neutral-200 rounded-sm overflow-hidden">
          <div className="cmyk-bar" />
          <form onSubmit={handleLogin} className="p-8 space-y-4">
            <h1 className="text-xl font-extrabold text-neutral-900">Admin Printex Kudus</h1>
            <p className="text-xs text-neutral-500">Masuk menggunakan akun Supabase Auth.</p>
            <input
              type="email"
              placeholder="Email Admin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm rounded-sm"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm rounded-sm"
              required
            />
            {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
            <button type="submit" className="w-full bg-neutral-900 text-white py-2.5 text-sm font-bold rounded-sm">
              Masuk
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="cmyk-bar" />
      <div className="max-w-6xl mx-auto p-5 md:p-8 space-y-6">
        <div className="flex justify-between items-center bg-white border border-neutral-200 p-4 rounded-sm">
          <div>
            <h1 className="font-extrabold text-neutral-900">Panel Admin — Printex Kudus</h1>
            {uploading && <p className="text-xs text-[#00AEEF] font-semibold">Mengunggah media...</p>}
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs font-bold text-red-600"
          >
            <LogOut size={15} /> Keluar
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['beranda', 'slides', 'tentang', 'produk', 'pesan', 'aktivitas'] as TabKey[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-xs font-bold uppercase border rounded-sm ${
                tab === t
                  ? 'bg-neutral-900 text-white border-neutral-900'
                  : 'bg-white text-neutral-700 border-neutral-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-white border border-neutral-200 p-6 rounded-sm">
          {tab === 'beranda' && (
            <div className="space-y-3 max-w-xl">
              <h2 className="font-bold text-sm uppercase tracking-wider text-neutral-500">
                Pengaturan Umum & Beranda
              </h2>
              <input placeholder="Judul Selamat Datang" value={settings.welcome_title || ''} onChange={(e) => setSettings({ ...settings, welcome_title: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <textarea placeholder="Subjudul" value={settings.welcome_subtitle || ''} onChange={(e) => setSettings({ ...settings, welcome_subtitle: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <input placeholder="Link Video YouTube / MP4" value={settings.video_url || ''} onChange={(e) => setSettings({ ...settings, video_url: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <input placeholder="No WA CS (628xxx)" value={settings.wa_cs || ''} onChange={(e) => setSettings({ ...settings, wa_cs: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <input placeholder="No WA Admin (628xxx)" value={settings.wa_admin || ''} onChange={(e) => setSettings({ ...settings, wa_admin: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <input placeholder="Link TikTok" value={settings.tiktok_url || ''} onChange={(e) => setSettings({ ...settings, tiktok_url: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <input placeholder="Link Instagram" value={settings.ig_url || ''} onChange={(e) => setSettings({ ...settings, ig_url: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <input placeholder="Link YouTube" value={settings.yt_url || ''} onChange={(e) => setSettings({ ...settings, yt_url: e.target.value })} className="w-full border border-neutral-300 p-2 text-sm rounded-sm" />
              <button
                onClick={async () => {
                  await supabase.from('site_settings').upsert({ ...settings, id: 1 });
                  alert('Pengaturan tersimpan.');
                }}
                className="bg-neutral-900 text-white px-5 py-2 text-xs font-bold rounded-sm"
              >
                Simpan Pengaturan
              </button>
            </div>
          )}

          {tab === 'slides' && (
            <div className="space-y-6">
              <form onSubmit={saveSlide} className="grid gap-3 max-w-xl border border-neutral-200 p-4 rounded-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-neutral-500">
                    {slideForm.id ? 'Edit Slide' : 'Tambah Slide Baru'}
                  </span>
                  {slideForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setSlideForm({
                          id: null,
                          title: '',
                          description: '',
                          media_type: 'image',
                          media_url: '',
                          image_url: '',
                          sort_order: 0,
                        })
                      }
                      className="text-xs text-neutral-500 flex items-center gap-1"
                    >
                      <X size={14} /> Batal Edit
                    </button>
                  )}
                </div>
                <input placeholder="Judul Slide" value={slideForm.title} onChange={(e) => setSlideForm({ ...slideForm, title: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" required />
                <textarea placeholder="Penjelasan" value={slideForm.description} onChange={(e) => setSlideForm({ ...slideForm, description: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <select value={slideForm.media_type} onChange={(e) => setSlideForm({ ...slideForm, media_type: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm">
                  <option value="image">Foto / Gambar</option>
                  <option value="video">Video</option>
                </select>
                <input placeholder="URL Foto atau Video (.mp4)" value={slideForm.media_url} onChange={(e) => setSlideForm({ ...slideForm, media_url: e.target.value, image_url: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) =>
                    handleMediaChange(e, ({ url, mediaType }) =>
                      setSlideForm({ ...slideForm, media_url: url, image_url: url, media_type: mediaType })
                    )
                  }
                  className="text-xs"
                />
                <button type="submit" className="bg-neutral-900 text-white px-4 py-2 text-xs font-bold rounded-sm w-fit flex items-center gap-1">
                  <Plus size={14} /> {slideForm.id ? 'Simpan Perubahan' : 'Tambah Slide'}
                </button>
              </form>

              <div className="space-y-2">
                {slides.map((s) => (
                  <div key={s.id} className="border border-neutral-200 p-3 flex justify-between items-center gap-3 rounded-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-12 bg-neutral-100 overflow-hidden shrink-0 rounded-sm">
                        <MediaPreview url={s.media_url || s.image_url} type={s.media_type} />
                      </div>
                      <span className="text-sm font-semibold truncate">{s.title}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() =>
                          setSlideForm({
                            id: s.id,
                            title: s.title || '',
                            description: s.description || '',
                            media_type: s.media_type || 'image',
                            media_url: s.media_url || s.image_url || '',
                            image_url: s.image_url || s.media_url || '',
                            sort_order: s.sort_order || 0,
                          })
                        }
                        className="text-neutral-700 hover:text-black p-1"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={async () => {
                          await supabase.from('home_slides').delete().eq('id', s.id);
                          loadAll();
                        }}
                        className="text-red-600 p-1"
                        title="Hapus"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'tentang' && (
            <div className="space-y-6">
              <form onSubmit={saveDivision} className="grid gap-3 max-w-xl border border-neutral-200 p-4 rounded-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-neutral-500">
                    {divForm.id ? 'Edit Divisi' : 'Tambah Divisi'}
                  </span>
                  {divForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setDivForm({
                          id: null,
                          name: '',
                          short_desc: '',
                          full_article: '',
                          media_type: 'image',
                          media_url: '',
                          image_url: '',
                        })
                      }
                      className="text-xs text-neutral-500 flex items-center gap-1"
                    >
                      <X size={14} /> Batal Edit
                    </button>
                  )}
                </div>
                <input placeholder="Nama Divisi" value={divForm.name} onChange={(e) => setDivForm({ ...divForm, name: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" required />
                <input placeholder="Deskripsi Singkat" value={divForm.short_desc} onChange={(e) => setDivForm({ ...divForm, short_desc: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <textarea placeholder="Artikel Lengkap" value={divForm.full_article} onChange={(e) => setDivForm({ ...divForm, full_article: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <select value={divForm.media_type} onChange={(e) => setDivForm({ ...divForm, media_type: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm">
                  <option value="image">Foto / Gambar</option>
                  <option value="video">Video</option>
                </select>
                <input placeholder="URL Foto atau Video" value={divForm.media_url} onChange={(e) => setDivForm({ ...divForm, media_url: e.target.value, image_url: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) =>
                    handleMediaChange(e, ({ url, mediaType }) =>
                      setDivForm({ ...divForm, media_url: url, image_url: url, media_type: mediaType })
                    )
                  }
                  className="text-xs"
                />
                <button type="submit" className="bg-neutral-900 text-white px-4 py-2 text-xs font-bold rounded-sm w-fit">
                  {divForm.id ? 'Simpan Perubahan' : 'Tambah Divisi'}
                </button>
              </form>

              <div className="space-y-2">
                {divisions.map((d) => (
                  <div key={d.id} className="border border-neutral-200 p-3 flex justify-between items-center gap-3 rounded-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-12 bg-neutral-100 overflow-hidden shrink-0 rounded-sm">
                        <MediaPreview url={d.media_url || d.image_url} type={d.media_type} />
                      </div>
                      <span className="text-sm font-semibold truncate">{d.name}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() =>
                          setDivForm({
                            id: d.id,
                            name: d.name || '',
                            short_desc: d.short_desc || '',
                            full_article: d.full_article || '',
                            media_type: d.media_type || 'image',
                            media_url: d.media_url || d.image_url || '',
                            image_url: d.image_url || d.media_url || '',
                          })
                        }
                        className="text-neutral-700 hover:text-black p-1"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={async () => {
                          await supabase.from('divisions').delete().eq('id', d.id);
                          loadAll();
                        }}
                        className="text-red-600 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'produk' && (
            <div className="space-y-6">
              <form onSubmit={saveProduct} className="grid gap-3 max-w-xl border border-neutral-200 p-4 rounded-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-neutral-500">
                    {prodForm.id ? 'Edit Produk' : 'Tambah Produk'}
                  </span>
                  {prodForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setProdForm({
                          id: null,
                          name: '',
                          category: 'DTF',
                          price: '',
                          description: '',
                          media_type: 'image',
                          media_url: '',
                          image_url: '',
                        })
                      }
                      className="text-xs text-neutral-500 flex items-center gap-1"
                    >
                      <X size={14} /> Batal Edit
                    </button>
                  )}
                </div>
                <input placeholder="Nama Produk" value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" required />
                <select value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm">
                  <option value="DTF">DTF</option>
                  <option value="Kain">Kain</option>
                  <option value="Kaos">Kaos</option>
                  <option value="Warna">Warna</option>
                </select>
                <input placeholder="Harga" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <textarea placeholder="Penjelasan Lengkap" value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <select value={prodForm.media_type} onChange={(e) => setProdForm({ ...prodForm, media_type: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm">
                  <option value="image">Foto / Gambar</option>
                  <option value="video">Video</option>
                </select>
                <input placeholder="URL Foto atau Video" value={prodForm.media_url} onChange={(e) => setProdForm({ ...prodForm, media_url: e.target.value, image_url: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) =>
                    handleMediaChange(e, ({ url, mediaType }) =>
                      setProdForm({ ...prodForm, media_url: url, image_url: url, media_type: mediaType })
                    )
                  }
                  className="text-xs"
                />
                <button type="submit" className="bg-neutral-900 text-white px-4 py-2 text-xs font-bold rounded-sm w-fit">
                  {prodForm.id ? 'Simpan Perubahan' : 'Tambah Produk'}
                </button>
              </form>

              <div className="space-y-2">
                {products.map((p) => (
                  <div key={p.id} className="border border-neutral-200 p-3 flex justify-between items-center gap-3 rounded-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-12 bg-neutral-100 overflow-hidden shrink-0 rounded-sm">
                        <MediaPreview url={p.media_url || p.image_url} type={p.media_type} />
                      </div>
                      <span className="text-sm font-semibold truncate">{p.name} ({p.category})</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() =>
                          setProdForm({
                            id: p.id,
                            name: p.name || '',
                            category: p.category || 'DTF',
                            price: p.price || '',
                            description: p.description || '',
                            media_type: p.media_type || 'image',
                            media_url: p.media_url || p.image_url || '',
                            image_url: p.image_url || p.media_url || '',
                          })
                        }
                        className="text-neutral-700 hover:text-black p-1"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={async () => {
                          await supabase.from('products').delete().eq('id', p.id);
                          loadAll();
                        }}
                        className="text-red-600 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'pesan' && (
            <div className="space-y-3">
              {messages.map((m) => (
                <div key={m.id} className="border border-neutral-200 p-4 flex justify-between items-start rounded-sm">
                  <div>
                    <p className="text-sm font-bold">{m.sender_name} <span className="font-normal text-neutral-500">({m.phone})</span></p>
                    <p className="text-sm text-neutral-700 mt-1">{m.message}</p>
                  </div>
                  <button
                    onClick={async () => {
                      await supabase.from('service_messages').delete().eq('id', m.id);
                      loadAll();
                    }}
                    className="text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === 'aktivitas' && (
            <div className="space-y-6">
              <form onSubmit={saveActivity} className="grid gap-3 max-w-xl border border-neutral-200 p-4 rounded-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-neutral-500">
                    {actForm.id ? 'Edit Aktivitas' : 'Tambah Aktivitas'}
                  </span>
                  {actForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setActForm({
                          id: null,
                          title: '',
                          caption: '',
                          media_type: 'image',
                          media_url: '',
                          image_url: '',
                        })
                      }
                      className="text-xs text-neutral-500 flex items-center gap-1"
                    >
                      <X size={14} /> Batal Edit
                    </button>
                  )}
                </div>
                <input placeholder="Judul Kegiatan" value={actForm.title} onChange={(e) => setActForm({ ...actForm, title: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" required />
                <textarea placeholder="Caption" value={actForm.caption} onChange={(e) => setActForm({ ...actForm, caption: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <select value={actForm.media_type} onChange={(e) => setActForm({ ...actForm, media_type: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm">
                  <option value="image">Foto / Gambar</option>
                  <option value="video">Video</option>
                </select>
                <input placeholder="URL Foto atau Video" value={actForm.media_url} onChange={(e) => setActForm({ ...actForm, media_url: e.target.value, image_url: e.target.value })} className="border border-neutral-300 p-2 text-sm rounded-sm" />
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) =>
                    handleMediaChange(e, ({ url, mediaType }) =>
                      setActForm({ ...actForm, media_url: url, image_url: url, media_type: mediaType })
                    )
                  }
                  className="text-xs"
                />
                <button type="submit" className="bg-neutral-900 text-white px-4 py-2 text-xs font-bold rounded-sm w-fit">
                  {actForm.id ? 'Simpan Perubahan' : 'Tambah Media'}
                </button>
              </form>

              <div className="space-y-2">
                {activities.map((a) => (
                  <div key={a.id} className="border border-neutral-200 p-3 flex justify-between items-center gap-3 rounded-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-12 bg-neutral-100 overflow-hidden shrink-0 rounded-sm">
                        <MediaPreview url={a.media_url || a.image_url} type={a.media_type} />
                      </div>
                      <span className="text-sm font-semibold truncate">{a.title}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() =>
                          setActForm({
                            id: a.id,
                            title: a.title || '',
                            caption: a.caption || '',
                            media_type: a.media_type || 'image',
                            media_url: a.media_url || a.image_url || '',
                            image_url: a.image_url || a.media_url || '',
                          })
                        }
                        className="text-neutral-700 hover:text-black p-1"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={async () => {
                          await supabase.from('activities').delete().eq('id', a.id);
                          loadAll();
                        }}
                        className="text-red-600 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}