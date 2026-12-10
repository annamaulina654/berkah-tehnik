"use server";

import { buatSupabaseServer } from "@/lib/supabase/server";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";

const METODE = ["kunjungan", "dibawa", "konsultasi"];
const PESAN_GAGAL_SIMPAN = "Permintaan gagal dikirim. Coba lagi atau hubungi kami lewat WhatsApp.";
const PESAN_BERHASIL =
  "Permintaan diterima. Pemilik Berkah Tehnik akan menghubungi Anda lewat WhatsApp untuk konfirmasi jadwal.";

// 0857-1234 5678 / 62857... / +62857... -> +62857...; null jika tidak valid.
function normalkanNomor(mentah) {
  let nomor = mentah.replace(/[\s.-]/g, "");
  if (nomor.startsWith("08")) nomor = "+62" + nomor.slice(1);
  else if (nomor.startsWith("628")) nomor = "+" + nomor;
  return /^\+62[0-9]{8,13}$/.test(nomor) ? nomor : null;
}

function ambilTeks(formData, nama) {
  return String(formData.get(nama) ?? "").trim();
}

export async function kirimPermintaan(stateSebelumnya, formData) {
  const nilai = {
    nama: ambilTeks(formData, "nama"),
    telepon: ambilTeks(formData, "telepon"),
    layanan_id: ambilTeks(formData, "layanan_id"),
    jenis_barang: ambilTeks(formData, "jenis_barang"),
    merek: ambilTeks(formData, "merek"),
    keluhan: ambilTeks(formData, "keluhan"),
    metode: ambilTeks(formData, "metode"),
    alamat: ambilTeks(formData, "alamat"),
  };
  // versi dipakai form untuk memuat ulang isian dari state setelah setiap kiriman.
  const versi = Date.now();

  // Kolom jebakan: manusia tidak melihatnya, bot biasanya mengisinya.
  if (ambilTeks(formData, "website")) {
    return { versi, berhasil: true, pesan: PESAN_BERHASIL, nilai: {} };
  }

  const error = {};
  if (nilai.nama.length < 2 || nilai.nama.length > 100) {
    error.nama = "Isi nama 2 sampai 100 karakter.";
  }
  const telepon = normalkanNomor(nilai.telepon);
  if (!nilai.telepon) {
    error.telepon = "Isi nomor WhatsApp Anda.";
  } else if (!telepon) {
    error.telepon = "Nomor WhatsApp tidak valid. Contoh yang benar: 0857 1234 5678.";
  }
  if (!/^[1-9]\d{0,17}$/.test(nilai.layanan_id)) {
    error.layanan_id = "Pilih layanan yang dibutuhkan.";
  }
  if (nilai.jenis_barang.length < 2 || nilai.jenis_barang.length > 100) {
    error.jenis_barang = "Isi jenis barang 2 sampai 100 karakter, contoh: AC 1 PK.";
  }
  if (nilai.merek.length > 100) {
    error.merek = "Merek/tipe maksimal 100 karakter.";
  }
  if (nilai.keluhan.length < 5 || nilai.keluhan.length > 1000) {
    error.keluhan = "Ceritakan keluhan 5 sampai 1000 karakter.";
  }
  if (!METODE.includes(nilai.metode)) {
    error.metode = "Pilih metode pelayanan.";
  }
  if (nilai.alamat.length > 300) {
    error.alamat = "Alamat maksimal 300 karakter.";
  } else if (nilai.metode === "kunjungan" && nilai.alamat.length < 5) {
    error.alamat = "Alamat wajib diisi jika teknisi datang ke lokasi.";
  }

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
      layanan_id: Number(nilai.layanan_id),
      nama: nilai.nama,
      telepon,
      jenis_barang: nilai.jenis_barang,
      merek: nilai.merek || null,
      keluhan: nilai.keluhan,
      metode: nilai.metode,
      alamat: nilai.alamat || null,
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
