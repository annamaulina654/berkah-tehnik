"use server";

import { after } from "next/server";
import { buatSupabaseServer } from "@/lib/supabase/server";
import { kirimNotifikasiPermintaanBaru } from "@/lib/push";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";
import {
  ambilTeks,
  bacaIsianPermintaan,
  barisPermintaan,
  buatKodePermintaan,
  validasiIsianPermintaan,
} from "@/lib/permintaan";

const PESAN_GAGAL_SIMPAN = "Permintaan gagal dikirim. Coba lagi atau hubungi kami lewat WhatsApp.";
// Kode error PostgreSQL untuk pelanggaran unique (di sini: kode permintaan sudah dipakai).
const KODE_BENTROK = "23505";

function pesanBerhasil(kode) {
  return `Permintaan diterima. Nomor permintaan Anda: ${kode}. Simpan nomor ini. Pemilik Berkah Tehnik akan menghubungi Anda lewat WhatsApp untuk konfirmasi jadwal.`;
}

export async function kirimPermintaan(stateSebelumnya, formData) {
  const nilai = bacaIsianPermintaan(formData);
  // versi dipakai form untuk memuat ulang isian dari state setelah setiap kiriman.
  const versi = Date.now();

  // Kolom jebakan: manusia tidak melihatnya, bot biasanya mengisinya.
  if (ambilTeks(formData, "website")) {
    // Bot: tampak berhasil, tetapi tidak ada yang disimpan.
    const kode = buatKodePermintaan();
    return { versi, berhasil: true, pesan: pesanBerhasil(kode), kode, nilai: {} };
  }

  const { error, telepon } = validasiIsianPermintaan(nilai);
  if (Object.keys(error).length > 0) {
    return { versi, berhasil: false, pesan: "Periksa lagi isian yang ditandai.", error, nilai };
  }

  let kode;
  let namaLayanan;
  try {
    // Pastikan layanan yang dipilih memang ada (hanya baca).
    const { data: layanan, error: errorLayanan } = await buatSupabaseServer()
      .from("produk")
      .select("id, nama")
      .eq("id", nilai.layanan_id)
      .maybeSingle();

    if (errorLayanan) throw new Error(errorLayanan.message);
    if (!layanan) {
      return {
        versi,
        berhasil: false,
        pesan: "Periksa lagi isian yang ditandai.",
        error: { layanan_id: "Layanan tidak ditemukan. Pilih layanan dari daftar." },
        nilai,
      };
    }

    namaLayanan = layanan.nama;

    // Simpan sebagai pengunjung (kunci publishable, RLS berlaku). Tanpa .select():
    // pengunjung tidak boleh membaca tabel ini. Kode dibuat di server; jika kebetulan
    // bentrok dengan kode yang sudah ada, buat kode baru dan coba sekali lagi.
    const supabase = await buatSupabaseSesi();
    const baris = { ...barisPermintaan(nilai, telepon), sumber: "website", status: "menunggu" };
    for (let percobaan = 1; percobaan <= 2; percobaan++) {
      kode = buatKodePermintaan();
      const { error: errorSimpan } = await supabase
        .from("permintaan_servis")
        .insert({ ...baris, kode });
      if (!errorSimpan) break;
      if (errorSimpan.code === KODE_BENTROK && percobaan === 1) continue;
      throw new Error(errorSimpan.code ?? errorSimpan.message);
    }
  } catch (err) {
    // Jangan mencatat nomor atau alamat pelanggan; cukup pesan error-nya.
    console.error("Permintaan servis gagal disimpan:", err.message);
    return { versi, berhasil: false, pesan: PESAN_GAGAL_SIMPAN, nilai };
  }

  // Notifikasi push ke admin dijalankan SETELAH respons terkirim: pelanggan tidak menunggu,
  // dan kegagalan notifikasi tidak membuat form gagal. (Kiriman bot sudah keluar lebih awal.)
  const layananNotif = namaLayanan;
  const kodeNotif = kode;
  after(async () => {
    try {
      await kirimNotifikasiPermintaanBaru({ kode: kodeNotif, layanan: layananNotif });
    } catch (err) {
      console.error("Notifikasi push gagal diproses:", err.message);
    }
  });

  return {
    versi,
    berhasil: true,
    pesan: pesanBerhasil(kode),
    kode,
    // Untuk tombol opsional "Kirim ringkasan ke WhatsApp toko".
    ringkasan: { kode, nama: nilai.nama, layanan: namaLayanan },
    nilai: {},
  };
}
