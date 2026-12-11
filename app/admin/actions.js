"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";
import { requireAdmin } from "@/lib/supabase/admin";
import { idValid } from "@/lib/permintaan";
import { bacaIsianLayanan, validasiIsianLayanan } from "@/lib/layanan";
import { BUCKET_FOTO, pathFotoLayanan, periksaFotoLayanan } from "@/lib/upload";

const PESAN_LOGIN_GAGAL = "Email atau password salah.";

export async function masuk(stateSebelumnya, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { pesan: PESAN_LOGIN_GAGAL };
  }

  try {
    const supabase = await buatSupabaseSesi();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      return { pesan: PESAN_LOGIN_GAGAL };
    }
  } catch (err) {
    console.error("Login gagal diproses:", err.message);
    return { pesan: "Login gagal diproses. Coba lagi beberapa saat lagi." };
  }

  // redirect() harus di luar try/catch agar tidak tertangkap sebagai error.
  redirect("/admin/ringkasan?notif=berhasil-masuk");
}

export async function keluar() {
  try {
    const supabase = await buatSupabaseSesi();
    await supabase.auth.signOut();
  } catch (err) {
    console.error("Keluar gagal diproses:", err.message);
  }

  redirect("/admin/login?notif=berhasil-keluar");
}

export async function gantiPassword(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  const passwordBaru = String(formData.get("password_baru") ?? "");
  const konfirmasi = String(formData.get("konfirmasi_password") ?? "");

  if (passwordBaru.length < 8) {
    return { berhasil: false, pesan: "Password baru minimal 8 karakter." };
  }
  if (passwordBaru !== konfirmasi) {
    return { berhasil: false, pesan: "Konfirmasi password tidak sama. Ketik ulang password baru." };
  }

  try {
    const { error } = await supabase.auth.updateUser({ password: passwordBaru });

    if (error) {
      // Jangan mencatat password; cukup kode error-nya.
      console.error("Ganti password ditolak:", error.code ?? error.status);
      if (error.code === "same_password") {
        return { berhasil: false, pesan: "Password baru harus berbeda dari password sekarang." };
      }
      if (error.code === "weak_password") {
        return {
          berhasil: false,
          pesan: "Password terlalu lemah. Pakai gabungan huruf besar, huruf kecil, dan angka.",
        };
      }
      return { berhasil: false, pesan: "Password gagal diganti. Coba lagi beberapa saat lagi." };
    }
  } catch (err) {
    console.error("Ganti password gagal diproses:", err.message);
    return { berhasil: false, pesan: "Password gagal diganti. Coba lagi beberapa saat lagi." };
  }

  return { berhasil: true, pesan: "Password berhasil diganti." };
}

const PESAN_PERIKSA = "Periksa lagi isian yang ditandai.";

export async function tambahLayanan(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  const nilai = bacaIsianLayanan(formData);
  const versi = Date.now();

  const { error, baris } = validasiIsianLayanan(nilai);
  if (Object.keys(error).length > 0) {
    return { versi, pesan: PESAN_PERIKSA, error, nilai };
  }

  try {
    const { error: errorSimpan } = await supabase.from("produk").insert(baris);
    if (errorSimpan) throw new Error(errorSimpan.code ?? errorSimpan.message);
  } catch (err) {
    console.error("Layanan gagal ditambah:", err.message);
    return { versi, pesan: "Layanan gagal disimpan. Coba lagi beberapa saat lagi.", nilai };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  // redirect() harus di luar try/catch agar tidak tertangkap sebagai error.
  redirect("/admin?notif=layanan-ditambah");
}

export async function ubahLayanan(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const nilai = bacaIsianLayanan(formData);
  const versi = Date.now();

  if (!idValid(id)) {
    return { versi, pesan: "Layanan tidak ditemukan.", nilai };
  }

  // Foto unggahan dari bucket "layanan" boleh dipertahankan, selain ikon bawaan.
  const { error, baris } = validasiIsianLayanan(nilai, {
    fotoUnggahanSah: pathFotoLayanan(nilai.foto_url) !== null,
  });
  if (Object.keys(error).length > 0) {
    return { versi, pesan: PESAN_PERIKSA, error, nilai };
  }

  try {
    const { data, error: errorSimpan } = await supabase
      .from("produk")
      .update(baris)
      .eq("id", id)
      .select("id");

    if (errorSimpan) throw new Error(errorSimpan.code ?? errorSimpan.message);
    if (!data || data.length === 0) {
      return { versi, pesan: "Layanan tidak ditemukan atau sudah dihapus.", nilai };
    }
  } catch (err) {
    console.error("Layanan gagal diubah:", err.message);
    return { versi, pesan: "Perubahan layanan gagal disimpan. Coba lagi beberapa saat lagi.", nilai };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/produk/${id}`);
  redirect("/admin?notif=layanan-diubah");
}

export async function hapusLayanan(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  if (!idValid(id)) {
    return { berhasil: false, pesan: "Layanan tidak ditemukan." };
  }

  let fotoLama = null;
  try {
    // Permintaan servis yang memakai layanan ini tetap tersimpan;
    // kolom layanan_id-nya menjadi kosong (on delete set null).
    const { data, error } = await supabase
      .from("produk")
      .delete()
      .eq("id", id)
      .select("id, foto_url");

    if (error) throw new Error(error.code ?? error.message);
    if (!data || data.length === 0) {
      return { berhasil: false, pesan: "Layanan tidak ditemukan atau sudah dihapus." };
    }
    fotoLama = data[0].foto_url;
  } catch (err) {
    console.error("Layanan gagal dihapus:", err.message);
    return { berhasil: false, pesan: "Layanan gagal dihapus. Coba lagi." };
  }

  // Baris sudah terhapus; hapus juga file fotonya jika berasal dari bucket (ikon bawaan dilewati).
  await hapusFileFoto(supabase, pathFotoLayanan(fotoLama));

  revalidatePath("/admin");
  revalidatePath("/");
  return { berhasil: true, pesan: "" };
}

// Hapus satu file di bucket "layanan". Gagal hapus hanya dicatat: data utama sudah benar.
async function hapusFileFoto(supabase, path) {
  if (!path) return;
  const { error } = await supabase.storage.from(BUCKET_FOTO).remove([path]);
  if (error) console.error("File foto gagal dihapus:", path, error.message);
}

export async function unggahFotoLayanan(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();
  const versi = Date.now();

  const id = String(formData.get("id") ?? "").trim();
  if (!idValid(id)) {
    return { versi, berhasil: false, pesan: "Layanan tidak ditemukan." };
  }

  const foto = await periksaFotoLayanan(formData.get("foto"));
  if (foto.error) {
    return { versi, berhasil: false, pesan: foto.error };
  }

  // Ambil foto lama dulu, supaya bisa dihapus setelah foto baru tersimpan.
  const { data: layanan, error: errorBaca } = await supabase
    .from("produk")
    .select("id, foto_url")
    .eq("id", id)
    .maybeSingle();
  if (errorBaca) {
    console.error("Gagal memuat layanan:", errorBaca.message);
    return { versi, berhasil: false, pesan: "Foto gagal diunggah. Coba lagi beberapa saat lagi." };
  }
  if (!layanan) {
    return { versi, berhasil: false, pesan: "Layanan tidak ditemukan atau sudah dihapus." };
  }

  // Unggah memakai sesi admin (RLS Storage berlaku), bukan secret key.
  const pathBaru = `${id}/${Date.now()}.${foto.ekstensi}`;
  const bucket = supabase.storage.from(BUCKET_FOTO);
  const { error: errorUnggah } = await bucket.upload(pathBaru, foto.bytes, {
    contentType: foto.tipe,
    upsert: false,
  });
  if (errorUnggah) {
    console.error("Foto gagal diunggah:", errorUnggah.message);
    return { versi, berhasil: false, pesan: "Foto gagal diunggah. Coba lagi beberapa saat lagi." };
  }

  const {
    data: { publicUrl },
  } = bucket.getPublicUrl(pathBaru);

  const { data: tersimpan, error: errorSimpan } = await supabase
    .from("produk")
    .update({ foto_url: publicUrl })
    .eq("id", id)
    .select("id");

  if (errorSimpan || !tersimpan || tersimpan.length === 0) {
    // Data tidak berubah: buang file baru supaya foto dan data lama tetap utuh.
    console.error("URL foto gagal disimpan:", errorSimpan?.message ?? "baris tidak ditemukan");
    await hapusFileFoto(supabase, pathBaru);
    return { versi, berhasil: false, pesan: "Foto gagal disimpan. Foto lama tetap dipakai." };
  }

  // Foto baru sudah dipakai; hapus file lama jika dari bucket (ikon bawaan tidak disentuh).
  await hapusFileFoto(supabase, pathFotoLayanan(layanan.foto_url));

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/produk/${id}`);
  revalidatePath(`/admin/produk/${id}/ubah`);
  return { versi, berhasil: true, pesan: "Foto berhasil diunggah." };
}
