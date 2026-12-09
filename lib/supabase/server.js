import { createClient } from "@supabase/supabase-js";

// Koneksi server untuk pengunjung (baca katalog dan detail).
// Hanya boleh diimpor dari Server Component, Server Action, atau Route Handler.
// Kunci rahasia melewati RLS, jadi jangan dipakai untuk aksi yang mengubah data.
export function buatSupabaseServer() {
  const url = process.env.SUPABASE_URL;
  const kunci = process.env.SUPABASE_SECRET_KEY;

  if (!url || !kunci) {
    throw new Error("SUPABASE_URL atau SUPABASE_SECRET_KEY belum diisi di .env.local.");
  }

  return createClient(url, kunci, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
