'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const STAGES = [
  'Diproses CS',
  'Proses Fedar',
  'Proses Press',
  'Hasil Akhir',
] as const;

type OrderItem = {
  id: string;
  order_code: string;
  customer_name: string;
  status: string;
  notes: string | null;
  result_photo_url: string | null;
};

export default function ProsesOrderPage() {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [orderCode, setOrderCode] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [status, setStatus] = useState<string>('Diproses CS');
  const [notes, setNotes] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function loadOrders() {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('updated_at', { ascending: false });
    if (data) setOrders(data);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const userEmail = data.session?.user?.email ?? null;
      setSessionEmail(userEmail);
      if (userEmail) loadOrders();
    });
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError('User/email atau sandi salah.');
      return;
    }
    setSessionEmail(data.user?.email ?? email);
    loadOrders();
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSessionEmail(null);
  }

  function selectOrder(item: OrderItem) {
    setOrderCode(item.order_code);
    setCustomerName(item.customer_name);
    setStatus(item.status);
    setNotes(item.notes ?? '');
    setPhotoUrl(item.result_photo_url ?? '');
    setMessage('');
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage('');
    const ext = file.name.split('.').pop() || 'jpg';
    const filePath = `hasil-order/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error } = await supabase.storage
      .from('printex-media')
      .upload(filePath, file, { upsert: true });

    if (error) {
      setUploading(false);
      setMessage('Gagal upload foto ke storage.');
      return;
    }

    const { data: publicData } = supabase.storage
      .from('printex-media')
      .getPublicUrl(filePath);

    setPhotoUrl(publicData.publicUrl);
    setUploading(false);
    setMessage('Foto hasil akhir berhasil diunggah.');
  }

  async function handleSaveOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!orderCode.trim() || !customerName.trim()) {
      setMessage('Kode order dan nama pelanggan wajib diisi.');
      return;
    }

    setSaving(true);
    setMessage('');

    const { error } = await supabase.from('orders').upsert(
      {
        order_code: orderCode.trim().toUpperCase(),
        customer_name: customerName.trim(),
        status,
        notes: notes.trim(),
        result_photo_url: photoUrl,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'order_code' }
    );

    setSaving(false);
    if (error) {
      setMessage('Gagal menyimpan status order.');
      return;
    }

    setMessage('Status order berhasil disimpan.');
    loadOrders();
  }

  if (!sessionEmail) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white border border-neutral-200 p-6 space-y-4 shadow-sm"
        >
          <div className="cmyk-bar w-full" />
          <h1 className="text-xl font-bold text-neutral-900">Login Petugas Order</h1>
          <p className="text-xs text-neutral-500">Masuk ke /proses memakai user dan sandi.</p>
          <input
            type="email"
            required
            placeholder="User / Email petugas"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm"
          />
          {authError && <p className="text-xs text-red-600">{authError}</p>}
          <button
            type="submit"
            className="w-full bg-neutral-950 text-white py-2 text-sm font-medium"
          >
            Masuk
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Update Status Order (/proses)</h1>
          <p className="text-xs text-neutral-500">Login sebagai: {sessionEmail}</p>
        </div>
        <button
          onClick={handleLogout}
          className="border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          Keluar
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveOrder}
          className="bg-white border border-neutral-200 p-5 space-y-4"
        >
          <h2 className="font-semibold text-neutral-900">Form Update Tahapan Order</h2>

          <div>
            <label className="block text-xs font-medium text-neutral-600 mb-1">Kode Order</label>
            <input
              type="text"
              placeholder="Contoh: ORD-001"
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 mb-1">Nama Pelanggan</label>
            <input
              type="text"
              placeholder="Nama pelanggan"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 mb-1">Tahapan Proses</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm bg-white"
            >
              {STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 mb-1">
              Foto Hasil Akhir (Upload File)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full border border-neutral-300 px-3 py-2 text-sm bg-white"
            />
            {uploading && <p className="text-xs text-neutral-500 mt-1">Mengunggah foto...</p>}
            {photoUrl && (
              <img
                src={photoUrl}
                alt="Preview hasil akhir"
                className="mt-2 h-36 w-full object-cover border border-neutral-200"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 mb-1">Catatan</label>
            <textarea
              rows={2}
              placeholder="Catatan tambahan (opsional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          {message && <p className="text-xs font-medium text-neutral-800">{message}</p>}

          <button
            type="submit"
            disabled={saving || uploading}
            className="w-full bg-neutral-950 text-white py-2.5 text-sm font-medium disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan Status Order'}
          </button>
        </form>

        <div className="bg-white border border-neutral-200 p-5 space-y-3">
          <h2 className="font-semibold text-neutral-900">Daftar Order Terbaru</h2>
          <div className="space-y-2 max-h-[480px] overflow-y-auto">
            {orders.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectOrder(item)}
                className="w-full text-left border border-neutral-200 p-3 hover:bg-neutral-50"
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{item.order_code}</span>
                  <span className="text-xs px-2 py-0.5 bg-neutral-100">{item.status}</span>
                </div>
                <p className="text-xs text-neutral-600 mt-0.5">{item.customer_name}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
