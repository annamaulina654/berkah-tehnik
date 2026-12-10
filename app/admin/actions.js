"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";
import { requireAdmin } from "@/lib/supabase/admin";
import { idValid } from "@/lib/permintaan";
import { bacaIsianLayanan, validasiIsianLayanan } from "@/lib/layanan";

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
  redirect("/admin");
}

export async function keluar() {
  try {
    const supabase = await buatSupabaseSesi();
    await supabase.auth.signOut();
  } catch (err) {
    console.error("Keluar gagal diproses:", err.message);
  }

  redirect("/admin/login");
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
  redirect("/admin");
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

  const { error, baris } = validasiIsianLayanan(nilai);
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
  redirect("/admin");
}

export async function hapusLayanan(stateSebelumnya, formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  if (!idValid(id)) {
    return { berhasil: false, pesan: "Layanan tidak ditemukan." };
  }

  try {
    // Permintaan servis yang memakai layanan ini tetap tersimpan;
    // kolom layanan_id-nya menjadi kosong (on delete set null).
    const { data, error } = await supabase.from("produk").delete().eq("id", id).select("id");

    if (error) throw new Error(error.code ?? error.message);
    if (!data || data.length === 0) {
      return { berhasil: false, pesan: "Layanan tidak ditemukan atau sudah dihapus." };
    }
  } catch (err) {
    console.error("Layanan gagal dihapus:", err.message);
    return { berhasil: false, pesan: "Layanan gagal dihapus. Coba lagi." };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  return { berhasil: true, pesan: "" };
}
