import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

type Announcement = {
  id: string;
  title: string;
  category: string;
  description: string;
  media_url: string | null;
  created_at: string;
};

export default async function PengumumanPage() {
  const { data } = await supabase
    .from('announcements')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  const items: Announcement[] = data ?? [];

  return (
    <div className="max-w-4xl mx-auto px-5 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Pengumuman</h1>
        <p className="text-sm text-neutral-500">
          Informasi jadwal libur, pemberitahuan mesin, dan update layanan Printex Kudus.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-neutral-500">Belum ada pengumuman aktif.</p>
      ) : (
        <div className="grid gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="border border-neutral-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase px-2.5 py-0.5 bg-neutral-100 text-neutral-800">
                  {item.category}
                </span>
                <span className="text-xs text-neutral-400">
                  {new Date(item.created_at).toLocaleDateString('id-ID')}
                </span>
              </div>
              <h2 className="text-lg font-bold text-neutral-900">{item.title}</h2>
              <p className="text-sm text-neutral-700 whitespace-pre-line">{item.description}</p>
              {item.media_url && (
                <img
                  src={item.media_url}
                  alt={item.title}
                  className="w-full max-h-96 object-contain border border-neutral-200 bg-neutral-50"
                />
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
