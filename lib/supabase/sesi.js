import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Koneksi sesi admin: login, keluar, dan aksi yang mengubah data.
// Memakai kunci publishable + cookie login, sehingga RLS tetap berlaku.
// Hanya boleh diimpor dari Server Component, Server Action, atau Route Handler.
export async function buatSupabaseSesi() {
  const url = process.env.SUPABASE_URL;
  const kunci = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !kunci) {
    throw new Error("SUPABASE_URL atau SUPABASE_PUBLISHABLE_KEY belum diisi di .env.local.");
  }

  const cookieStore = await cookies();

  return createServerClient(url, kunci, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(daftarCookie) {
        try {
          daftarCookie.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Dipanggil dari Server Component: cookie tidak bisa ditulis di sini.
          // Aman diabaikan; Server Action dan proxy.js yang memperbarui cookie.
        }
      },
    },
  });
}
