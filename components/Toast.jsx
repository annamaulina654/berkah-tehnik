"use client";

import { Suspense, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PESAN_PERIKSA_ISIAN, ambilNotifikasi } from "@/lib/notifikasi";

const KonteksToast = createContext(null);
const MAKS_TOAST = 3;
const LAMA_TAMPIL = { berhasil: 4000, info: 6000 }; // gagal: bertahan sampai ditutup

const gaya = {
  berhasil: { garis: "border-l-green-700", ikon: "bg-green-700", label: "Berhasil" },
  gagal: { garis: "border-l-bahaya", ikon: "bg-bahaya", label: "Gagal" },
  info: { garis: "border-l-utama", ikon: "bg-utama", label: "Info" },
};

const ikon = {
  berhasil: <path d="m5 12.5 4.2 4L19 7" />,
  gagal: <path d="M7 7l10 10M17 7 7 17" />,
  info: <path d="M12 11v6M12 7.5v.5" />,
};

// Penyedia toast. Dipasang sekali di app/layout.jsx.
export function PenyediaToast({ children }) {
  const [daftar, setDaftar] = useState([]);
  const idBerikut = useRef(1);
  const pengatur = useRef(new Map());

  const tutup = useCallback((id) => {
    setDaftar((d) => d.filter((t) => t.id !== id));
    clearTimeout(pengatur.current.get(id));
    pengatur.current.delete(id);
  }, []);

  const tampilkan = useCallback(
    (jenis, pesan) => {
      if (!pesan) return;
      const id = idBerikut.current++;
      setDaftar((d) => [...d, { id, jenis, pesan }].slice(-MAKS_TOAST));
      if (LAMA_TAMPIL[jenis]) {
        pengatur.current.set(id, setTimeout(() => tutup(id), LAMA_TAMPIL[jenis]));
      }
    },
    [tutup]
  );

  useEffect(() => {
    const semua = pengatur.current;
    return () => semua.forEach((t) => clearTimeout(t));
  }, []);

  const api = useMemo(
    () => ({
      berhasil: (pesan) => tampilkan("berhasil", pesan),
      gagal: (pesan) => tampilkan("gagal", pesan),
      info: (pesan) => tampilkan("info", pesan),
      // Dari state Server Action: { berhasil, pesan, error }.
      dariHasil: (hasil, { pesanBerhasil } = {}) => {
        if (!hasil) return;
        if (hasil.error && Object.keys(hasil.error).length > 0) tampilkan("gagal", PESAN_PERIKSA_ISIAN);
        else if (hasil.berhasil) tampilkan("berhasil", pesanBerhasil ?? hasil.pesan);
        else tampilkan("gagal", hasil.pesan);
      },
    }),
    [tampilkan]
  );

  const gagal = daftar.filter((t) => t.jenis === "gagal");
  const lainnya = daftar.filter((t) => t.jenis !== "gagal");

  return (
    <KonteksToast.Provider value={api}>
      {children}
      <Suspense fallback={null}>
        <NotifDariUrl />
      </Suspense>

      {/* HP: atas tengah, di bawah header. Desktop: kanan atas. Jauh dari tombol WA melayang
          dan menu bawah admin yang ada di bawah layar. Wilayah live selalu ada di DOM. */}
      <div className="pointer-events-none fixed inset-x-3 top-[72px] z-[80] print:hidden flex flex-col gap-2 sm:inset-x-auto sm:top-20 sm:right-4 sm:w-[360px]">
        <div role="alert" className="flex flex-col gap-2">
          {gagal.map((t) => (
            <KartuToast key={t.id} toast={t} onTutup={tutup} />
          ))}
        </div>
        <div role="status" aria-live="polite" className="flex flex-col gap-2">
          {lainnya.map((t) => (
            <KartuToast key={t.id} toast={t} onTutup={tutup} />
          ))}
        </div>
      </div>
    </KonteksToast.Provider>
  );
}

function KartuToast({ toast, onTutup }) {
  const g = gaya[toast.jenis];
  return (
    <div
      className={`pointer-events-auto flex animate-masuk-atas items-start gap-3 rounded-[14px] border border-l-4 border-garis bg-latar p-3.5 shadow-[0_18px_40px_-16px_rgb(11_46_89/0.45)] ${g.garis}`}
    >
      <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${g.ikon}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          {ikon[toast.jenis]}
        </svg>
      </span>
      <p className="min-w-0 flex-1 pt-0.5 text-sm font-semibold text-teks">
        <span className="sr-only">{g.label}: </span>
        {toast.pesan}
      </p>
      <button
        type="button"
        onClick={() => onTutup(toast.id)}
        aria-label="Tutup notifikasi"
        className="-m-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-teks-lembut transition-colors duration-200 hover:bg-permukaan hover:text-teks"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
          <path d="M7 7l10 10M17 7 7 17" />
        </svg>
      </button>
    </div>
  );
}

// Membaca ?notif=<kunci> sekali, menampilkan teks tetap dari lib/notifikasi.js,
// lalu menghapus ?notif dari URL tanpa memuat ulang halaman.
function NotifDariUrl() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const toast = useContext(KonteksToast);
  const sudah = useRef(null);
  const kunci = params.get("notif");

  useEffect(() => {
    if (kunci === null) return;
    const tanda = `${pathname}?${params.toString()}`;
    if (sudah.current === tanda) return; // cegah dobel (Strict Mode)
    sudah.current = tanda;

    const notif = ambilNotifikasi(kunci); // kunci tak dikenal: tidak menampilkan apa pun
    if (notif) toast[notif.jenis](notif.pesan);

    const sisa = new URLSearchParams(params.toString());
    sisa.delete("notif");
    const query = sisa.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [kunci, params, pathname, router, toast]);

  return null;
}

export function useToast() {
  const api = useContext(KonteksToast);
  if (!api) throw new Error("useToast harus dipakai di dalam PenyediaToast.");
  return api;
}

// Panggil toast setiap kali state hasil Server Action berubah.
export function useToastHasil(state, opsi) {
  const toast = useToast();
  useEffect(() => {
    toast.dariHasil(state, opsi);
    // opsi sengaja tidak ikut: cukup bereaksi pada state baru.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, toast]);
}
