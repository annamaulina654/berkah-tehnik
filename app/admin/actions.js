"use server";

import { redirect } from "next/navigation";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";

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
