"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import {
  METODE,
  STATUS,
  SUMBER_MANUAL,
  ambilTeks,
  bacaIsianPermintaan,
  barisPermintaan,
  idValid,
  periksaAlamat,
  validasiIsianPermintaan,
} from "@/lib/permintaan";

export async function tambahPermintaanManual(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  const nilai = { ...bacaIsianPermintaan(formData), sumber: ambilTeks(formData, "sumber") };
  const versi = Date.now();

  const { error, telepon } = validasiIsianPermintaan(nilai);
  if (!SUMBER_MANUAL.includes(nilai.sumber)) {
    error.sumber = "Pilih sumber permintaan: WhatsApp, Telepon, atau Datang langsung.";
  }
  if (Object.keys(error).length > 0) {
    return { versi, berhasil: false, pesan: "Periksa lagi isian yang ditandai.", error, nilai };
  }

  let idBaru;
  try {
    const { data: layanan, error: errorLayanan } = await supabase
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

    // Kode permintaan (BT-xxxxxx) sengaja tidak dikirim: database membuatnya otomatis
    // lewat default kolom kode (docs/kode-permintaan.sql).
    const { data, error: errorSimpan } = await supabase
      .from("permintaan_servis")
      .insert({ ...barisPermintaan(nilai, telepon), sumber: nilai.sumber, status: "menunggu" })
      .select("id")
      .single();

    if (errorSimpan) throw new Error(errorSimpan.code ?? errorSimpan.message);
    idBaru = data.id;
  } catch (err) {
    // Jangan mencatat nomor atau alamat pelanggan; cukup pesan error-nya.
    console.error("Permintaan manual gagal disimpan:", err.message);
    return { versi, berhasil: false, pesan: "Permintaan gagal disimpan. Coba lagi.", nilai };
  }

  revalidatePath("/admin/permintaan");
  // redirect() harus di luar try/catch agar tidak tertangkap sebagai error.
  redirect(`/admin/permintaan/${idBaru}?notif=permintaan-dicatat`);
}

export async function ubahPermintaan(stateSebelumnya, formData) {
  const { supabase } = await requireAdmin();

  const id = ambilTeks(formData, "id");
  const nilai = {
    status: ambilTeks(formData, "status"),
    metode: ambilTeks(formData, "metode"),
    alamat: ambilTeks(formData, "alamat"),
    catatan_admin: ambilTeks(formData, "catatan_admin"),
  };
  const versi = Date.now();

  if (!idValid(id)) {
    return { versi, berhasil: false, pesan: "Permintaan tidak ditemukan.", nilai };
  }

  const error = {};
  if (!STATUS.includes(nilai.status)) error.status = "Pilih status yang tersedia.";
  if (!METODE.includes(nilai.metode)) error.metode = "Pilih metode pelayanan.";
  const errorAlamat = periksaAlamat(nilai.alamat, nilai.metode);
  if (errorAlamat) error.alamat = errorAlamat;
  if (nilai.catatan_admin.length > 1000) error.catatan_admin = "Catatan maksimal 1000 karakter.";

  if (Object.keys(error).length > 0) {
    return { versi, berhasil: false, pesan: "Periksa lagi isian yang ditandai.", error, nilai };
  }

  try {
    const { data, error: errorSimpan } = await supabase
      .from("permintaan_servis")
      .update({
        status: nilai.status,
        metode: nilai.metode,
        alamat: nilai.alamat || null,
        catatan_admin: nilai.catatan_admin || null,
      })
      .eq("id", id)
      .select("id");

    if (errorSimpan) throw new Error(errorSimpan.code ?? errorSimpan.message);
    if (!data || data.length === 0) {
      return { versi, berhasil: false, pesan: "Permintaan tidak ditemukan.", nilai };
    }
  } catch (err) {
    console.error("Permintaan gagal diubah:", err.message);
    return { versi, berhasil: false, pesan: "Perubahan gagal disimpan. Coba lagi.", nilai };
  }

  revalidatePath("/admin/permintaan");
  revalidatePath(`/admin/permintaan/${id}`);
  return { versi, berhasil: true, pesan: "Perubahan tersimpan.", nilai };
}
