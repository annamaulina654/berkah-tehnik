"use server";

import { requireAdmin } from "@/lib/supabase/admin";

const BATAS_TEKS = 512;

function teksValid(nilai) {
  return typeof nilai === "string" && nilai.length > 0 && nilai.length <= BATAS_TEKS;
}

function endpointValid(endpoint) {
  if (typeof endpoint !== "string" || endpoint.length > 2048) return false;
  try {
    return new URL(endpoint).protocol === "https:";
  } catch {
    return false;
  }
}

// Simpan langganan push perangkat admin ini. Data dari PushSubscription.toJSON().
export async function simpanLangganan(langganan) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin(); // sesi admin, RLS berlaku

  const endpoint = langganan?.endpoint;
  const p256dh = langganan?.keys?.p256dh;
  const auth = langganan?.keys?.auth;
  const perangkat = typeof langganan?.perangkat === "string" ? langganan.perangkat.slice(0, 200) : null;

  if (!endpointValid(endpoint) || !teksValid(p256dh) || !teksValid(auth)) {
    return { berhasil: false, pesan: "Data langganan notifikasi tidak valid. Coba aktifkan lagi." };
  }

  const { error } = await supabase
    .from("langganan_push")
    .upsert({ endpoint, p256dh, auth, perangkat }, { onConflict: "endpoint" });

  if (error) {
    console.error("Langganan push gagal disimpan:", error.code ?? error.message);
    return { berhasil: false, pesan: "Notifikasi gagal diaktifkan. Coba lagi." };
  }
  return { berhasil: true, pesan: "Notifikasi aktif di perangkat ini." };
}

// Hapus langganan push perangkat admin ini.
export async function hapusLangganan(endpoint) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  const { supabase } = await requireAdmin();

  if (!endpointValid(endpoint)) {
    return { berhasil: false, pesan: "Data langganan notifikasi tidak valid." };
  }

  const { error } = await supabase.from("langganan_push").delete().eq("endpoint", endpoint);
  if (error) {
    console.error("Langganan push gagal dihapus:", error.code ?? error.message);
    return { berhasil: false, pesan: "Notifikasi gagal dimatikan. Coba lagi." };
  }
  return { berhasil: true, pesan: "Notifikasi dimatikan di perangkat ini." };
}
