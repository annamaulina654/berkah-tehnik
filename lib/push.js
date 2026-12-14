// Notifikasi push untuk admin (hanya server).
import "server-only";
import { sendNotification, setVapidDetails } from "web-push";
import { buatSupabaseServer } from "@/lib/supabase/server";

// Kunci VAPID dari env. Jika belum lengkap, push dilewati tanpa error.
function siapkanVapid() {
  const publik = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privat = process.env.VAPID_PRIVATE_KEY;
  const subjek = process.env.VAPID_SUBJECT;
  if (!publik || !privat || !subjek) return false;
  try {
    setVapidDetails(subjek, publik, privat);
    return true;
  } catch (err) {
    // Misalnya VAPID_SUBJECT bukan mailto:/https:. Pesan error web-push tidak berisi data pelanggan.
    console.error("Kunci VAPID tidak valid:", err.message);
    return false;
  }
}

// Kirim "Permintaan servis baru" ke semua perangkat admin yang berlangganan.
// Isi notifikasi sengaja hanya nomor permintaan dan nama layanan: notifikasi tampil di
// layar kunci, jadi JANGAN masukkan nama, nomor WhatsApp, alamat, atau keluhan pelanggan.
export async function kirimNotifikasiPermintaanBaru({ kode, layanan }) {
  if (!siapkanVapid()) return;

  // PENGECUALIAN aturan kunci rahasia: buatSupabaseServer() memakai SUPABASE_SECRET_KEY.
  // Fungsi ini berjalan setelah pengunjung mengirim form (tanpa sesi admin), sedangkan
  // tabel langganan_push hanya boleh dibaca admin (RLS). Ini satu-satunya tempat kunci
  // rahasia dipakai untuk mengubah data: menghapus langganan yang sudah kedaluwarsa.
  const supabase = buatSupabaseServer();

  const { data: daftar, error } = await supabase.from("langganan_push").select("id, endpoint, p256dh, auth");
  if (error) {
    console.error("Gagal membaca langganan push:", error.message);
    return;
  }
  if (!daftar?.length) return;

  const isi = JSON.stringify({
    judul: "Permintaan servis baru",
    isi: `${kode} · ${layanan}`,
    url: "/admin/permintaan",
    tag: kode,
  });

  const kedaluwarsa = [];
  await Promise.all(
    daftar.map(async (l) => {
      try {
        await sendNotification({ endpoint: l.endpoint, keys: { p256dh: l.p256dh, auth: l.auth } }, isi, {
          TTL: 60 * 60 * 24, // simpan di layanan push maks. 1 hari jika perangkat sedang mati
        });
      } catch (err) {
        if (err.statusCode === 404 || err.statusCode === 410) {
          kedaluwarsa.push(l.id); // langganan sudah tidak berlaku
        } else {
          // Hanya status dan pesan; tanpa endpoint atau data pelanggan.
          console.error("Notifikasi push gagal dikirim:", err.statusCode ?? "", err.message);
        }
      }
    })
  );

  if (kedaluwarsa.length) {
    const { error: errorHapus } = await supabase.from("langganan_push").delete().in("id", kedaluwarsa);
    if (errorHapus) console.error("Gagal menghapus langganan kedaluwarsa:", errorHapus.message);
  }
}
