"use client";

import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/Toast";
import { hapusLangganan, simpanLangganan } from "@/app/admin/push-actions";

const MODE_DEV = process.env.NODE_ENV !== "production";

// Kunci publik VAPID (base64url) -> Uint8Array untuk pushManager.subscribe.
function ubahKunci(base64url) {
  const padding = "=".repeat((4 - (base64url.length % 4)) % 4);
  const base64 = (base64url + padding).replace(/-/g, "+").replace(/_/g, "/");
  const biner = atob(base64);
  return Uint8Array.from(biner, (c) => c.charCodeAt(0));
}

function browserMendukung() {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

// Registrasi service worker (/sw.js). Di mode development sw.js tidak didaftarkan,
// jadi pakai getRegistration() agar tidak menunggu selamanya di serviceWorker.ready.
async function ambilRegistrasi() {
  const reg = await navigator.serviceWorker.getRegistration("/");
  if (!reg) return null;
  return navigator.serviceWorker.ready;
}

// Tombol aktif/matikan notifikasi push untuk perangkat admin ini (di halaman Ringkasan).
// kunciPublik dikirim dari server (NEXT_PUBLIC_VAPID_PUBLIC_KEY).
export default function TombolNotifikasi({ kunciPublik }) {
  const toast = useToast();
  // memuat | tidak-didukung | ditolak | belum | aktif
  const [keadaan, setKeadaan] = useState("memuat");
  const [proses, setProses] = useState(false);

  const periksa = useCallback(async () => {
    if (!browserMendukung()) return setKeadaan("tidak-didukung");
    if (Notification.permission === "denied") return setKeadaan("ditolak");
    try {
      const reg = await ambilRegistrasi();
      const sub = reg ? await reg.pushManager.getSubscription() : null;
      setKeadaan(sub ? "aktif" : "belum");
    } catch {
      setKeadaan("belum");
    }
  }, []);

  useEffect(() => {
    periksa();
  }, [periksa]);

  async function aktifkan() {
    setProses(true);
    try {
      const izin = await Notification.requestPermission();
      if (izin !== "granted") {
        setKeadaan(izin === "denied" ? "ditolak" : "belum");
        toast.gagal("Izin notifikasi tidak diberikan.");
        return;
      }

      const reg = await ambilRegistrasi();
      if (!reg) {
        toast.gagal("Service worker belum aktif. Fitur ini hanya berjalan setelah npm run build && npm start.");
        return;
      }

      const opsi = { userVisibleOnly: true, applicationServerKey: ubahKunci(kunciPublik) };
      let sub;
      try {
        sub = await reg.pushManager.subscribe(opsi);
      } catch {
        // Misalnya langganan lama memakai kunci VAPID lain: lepas dulu lalu coba sekali lagi.
        const lama = await reg.pushManager.getSubscription();
        if (!lama) throw new Error("subscribe gagal");
        await lama.unsubscribe();
        sub = await reg.pushManager.subscribe(opsi);
      }

      const hasil = await simpanLangganan({ ...sub.toJSON(), perangkat: navigator.userAgent });
      if (!hasil?.berhasil) {
        await sub.unsubscribe().catch(() => {}); // jangan biarkan langganan yang tidak tersimpan
        toast.gagal(hasil?.pesan ?? "Notifikasi gagal diaktifkan. Coba lagi.");
        setKeadaan("belum");
        return;
      }
      setKeadaan("aktif");
      toast.berhasil(hasil.pesan);
    } catch {
      toast.gagal("Notifikasi gagal diaktifkan. Coba lagi.");
      await periksa();
    } finally {
      setProses(false);
    }
  }

  async function matikan() {
    setProses(true);
    try {
      const reg = await ambilRegistrasi();
      const sub = reg ? await reg.pushManager.getSubscription() : null;
      if (sub) {
        const endpoint = sub.endpoint;
        await sub.unsubscribe();
        const hasil = await hapusLangganan(endpoint);
        if (!hasil?.berhasil) {
          toast.gagal(hasil?.pesan ?? "Notifikasi gagal dimatikan. Coba lagi.");
          return;
        }
      }
      setKeadaan("belum");
      toast.info("Notifikasi dimatikan di perangkat ini.");
    } catch {
      toast.gagal("Notifikasi gagal dimatikan. Coba lagi.");
      await periksa();
    } finally {
      setProses(false);
    }
  }

  const kelasTombol =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-70";

  return (
    <section
      aria-labelledby="judul-notifikasi"
      className="flex flex-col gap-3 rounded-[20px] border border-garis bg-latar p-5 shadow-[0_12px_30px_-20px_rgb(11_46_89/0.35)] sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3.5">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-aksen-lembut text-utama">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
          </svg>
        </span>
        <div className="min-w-0">
          <h2 id="judul-notifikasi" className="font-extrabold text-teks">
            Notifikasi permintaan baru
          </h2>
          <p className="mt-0.5 text-sm text-teks-lembut" aria-live="polite">
            {keadaan === "memuat" && "Memeriksa notifikasi di perangkat ini..."}
            {keadaan === "aktif" && "Aktif di perangkat ini. Anda akan diberi tahu saat ada permintaan baru."}
            {keadaan === "belum" && "Terima pemberitahuan di perangkat ini setiap ada permintaan servis baru."}
            {keadaan === "tidak-didukung" &&
              "Browser ini belum mendukung notifikasi push. Di iPhone/iPad, pasang web ini ke Layar Utama dulu (Bagikan → Tambahkan ke Layar Utama), lalu buka dari ikon itu."}
            {keadaan === "ditolak" &&
              "Izin notifikasi diblokir. Buka pengaturan situs di browser (ikon gembok di samping alamat) → Notifikasi → Izinkan, lalu muat ulang halaman ini."}
          </p>
          {!kunciPublik && (
            <p className="mt-1 text-xs font-semibold text-bahaya">
              Kunci VAPID belum diisi di environment variable, jadi notifikasi belum bisa diaktifkan.
            </p>
          )}
          {MODE_DEV && (
            <p className="mt-1 text-xs text-teks-lembut">
              Catatan: di mode development fitur ini tidak berjalan. Coba setelah <code>npm run build &amp;&amp; npm start</code>.
            </p>
          )}
        </div>
      </div>

      {keadaan === "belum" && (
        <button
          type="button"
          onClick={aktifkan}
          disabled={proses || !kunciPublik}
          className={`${kelasTombol} shrink-0 bg-utama text-white hover:bg-utama-gelap`}
        >
          {proses ? "Mengaktifkan..." : "Aktifkan notifikasi"}
        </button>
      )}
      {keadaan === "aktif" && (
        <button
          type="button"
          onClick={matikan}
          disabled={proses}
          className={`${kelasTombol} shrink-0 border border-garis bg-latar text-teks hover:border-utama hover:text-utama`}
        >
          {proses ? "Mematikan..." : "Matikan notifikasi"}
        </button>
      )}
    </section>
  );
}
