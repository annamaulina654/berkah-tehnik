"use server";

import { buatSupabaseServer } from "@/lib/supabase/server";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";
import {
  ambilTeks,
  bacaIsianPermintaan,
  barisPermintaan,
  validasiIsianPermintaan,
} from "@/lib/permintaan";

const PESAN_GAGAL_SIMPAN = "Permintaan gagal dikirim. Coba lagi atau hubungi kami lewat WhatsApp.";
const PESAN_BERHASIL =
  "Permintaan diterima. Pemilik Berkah Tehnik akan menghubungi Anda lewat WhatsApp untuk konfirmasi jadwal.";

export async function kirimPermintaan(stateSebelumnya, formData) {
  const nilai = bacaIsianPermintaan(formData);
  // versi dipakai form untuk memuat ulang isian dari state setelah setiap kiriman.
  const versi = Date.now();

  // Kolom jebakan: manusia tidak melihatnya, bot biasanya mengisinya.
  if (ambilTeks(formData, "website")) {
    return { versi, berhasil: true, pesan: PESAN_BERHASIL, nilai: {} };
  }

  const { error, telepon } = validasiIsianPermintaan(nilai);
  if (Object.keys(error).length > 0) {
    return { versi, berhasil: false, pesan: "Periksa lagi isian yang ditandai.", error, nilai };
  }

  try {
    // Pastikan layanan yang dipilih memang ada (hanya baca).
    const { data: layanan, error: errorLayanan } = await buatSupabaseServer()
      .from("produk")
      .select("id")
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

    // Simpan sebagai pengunjung (kunci publishable, RLS berlaku). Tanpa .select():
    // pengunjung tidak boleh membaca tabel ini.
    const supabase = await buatSupabaseSesi();
    const { error: errorSimpan } = await supabase.from("permintaan_servis").insert({
      ...barisPermintaan(nilai, telepon),
      sumber: "website",
      status: "menunggu",
    });

    if (errorSimpan) throw new Error(errorSimpan.code ?? errorSimpan.message);
  } catch (err) {
    // Jangan mencatat nomor atau alamat pelanggan; cukup pesan error-nya.
    console.error("Permintaan servis gagal disimpan:", err.message);
    return { versi, berhasil: false, pesan: PESAN_GAGAL_SIMPAN, nilai };
  }

  return { versi, berhasil: true, pesan: PESAN_BERHASIL, nilai: {} };
}
