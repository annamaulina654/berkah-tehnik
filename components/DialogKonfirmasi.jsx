"use client";

import { useEffect, useId, useRef } from "react";

const IKON = {
  hapus: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />,
  keluar: (
    <>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M10 17l-5-5 5-5M5 12h11" />
    </>
  ),
};

// Dialog konfirmasi modal memakai <dialog> bawaan browser (showModal):
// halaman di belakangnya tidak bisa diklik/difokus, Esc menutup.
// Tambahan: fokus awal ke "Batal", Tab berputar di dalam dialog, klik latar menutup.
export default function DialogKonfirmasi({
  buka,
  judul,
  pesan,
  labelKonfirmasi = "Hapus",
  labelProses = "Menghapus...",
  sedangProses = false,
  nada = "bahaya", // warna tombol konfirmasi: "bahaya" (merah) atau "utama" (biru tua)
  ikon = "hapus", // "hapus" (tempat sampah) atau "keluar" (pintu keluar)
  onBatal,
  onKonfirmasi,
}) {
  const ref = useRef(null);
  const batalRef = useRef(null);
  const idJudul = useId();
  const idPesan = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (buka && !dialog.open) {
      dialog.showModal();
      batalRef.current?.focus();
    } else if (!buka && dialog.open) {
      dialog.close();
    }
  }, [buka]);

  function tanganiTombol(event) {
    if (event.key !== "Tab") return;
    const bisaFokus = ref.current.querySelectorAll("button:not([disabled])");
    if (bisaFokus.length === 0) return;
    const pertama = bisaFokus[0];
    const terakhir = bisaFokus[bisaFokus.length - 1];
    if (event.shiftKey && document.activeElement === pertama) {
      event.preventDefault();
      terakhir.focus();
    } else if (!event.shiftKey && document.activeElement === terakhir) {
      event.preventDefault();
      pertama.focus();
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={idJudul}
      aria-describedby={idPesan}
      onKeyDown={tanganiTombol}
      // Esc: browser memicu "cancel"; tutup lewat state supaya tetap sinkron.
      onCancel={(event) => {
        event.preventDefault();
        if (!sedangProses) onBatal();
      }}
      // Klik di luar kartu (di latar) menutup dialog.
      onClick={(event) => {
        if (event.target === ref.current && !sedangProses) onBatal();
      }}
      className="m-auto w-[calc(100%-36px)] max-w-sm rounded-[20px] bg-transparent p-0 backdrop:bg-utama-gelap/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="animate-muncul rounded-[20px] bg-latar p-6 text-left shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]">
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              nada === "utama" ? "bg-aksen-lembut text-utama" : "bg-bahaya/10 text-bahaya"
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              {IKON[ikon] ?? IKON.hapus}
            </svg>
          </span>
          <div className="min-w-0">
            <h2 id={idJudul} className="text-lg font-extrabold text-teks">
              {judul}
            </h2>
            <p id={idPesan} className="mt-1.5 text-sm leading-relaxed text-teks-lembut">
              {pesan}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={batalRef}
            type="button"
            onClick={onBatal}
            disabled={sedangProses}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-garis bg-latar px-4 text-sm font-semibold text-teks transition-colors duration-200 hover:border-utama hover:text-utama disabled:opacity-70"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onKonfirmasi}
            disabled={sedangProses}
            className={`inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold text-white transition-[filter,background-color] duration-200 disabled:cursor-not-allowed disabled:opacity-70 ${
              nada === "utama" ? "bg-utama hover:bg-utama-gelap" : "bg-bahaya hover:brightness-90"
            }`}
          >
            {sedangProses ? labelProses : labelKonfirmasi}
          </button>
        </div>
      </div>
    </dialog>
  );
}
