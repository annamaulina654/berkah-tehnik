"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import KartuProduk from "@/components/KartuProduk";
import MunculSaatScroll from "@/components/MunculSaatScroll";
import Tombol from "@/components/Tombol";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import { KATEGORI_LAYANAN } from "@/lib/layanan";

const JEDA_KETIK = 200; // ms

// URL beranda dari kategori dan kata kunci; parameter kosong tidak ditulis.
function urlBeranda(kategori, q) {
  const params = new URLSearchParams();
  if (kategori) params.set("kategori", kategori);
  if (q) params.set("q", q);
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

function saring(daftar, kategori, q) {
  const kunci = q.trim().toLowerCase();
  return daftar.filter(
    (l) => (!kategori || l.kategori === kategori) && (!kunci || l.nama.toLowerCase().includes(kunci))
  );
}

// Jeda muncul bergantian untuk 6 kartu pertama (hanya saat halaman pertama dibuka).
function jedaKartu(urutan) {
  return urutan < 6 ? { animationDelay: `${urutan * 80}ms` } : undefined;
}

// Filter kategori + pencarian + grid kartu. Semua layanan sudah dikirim dari server,
// jadi penyaringan terjadi di browser tanpa permintaan baru.
// Tanpa JavaScript: chip berupa tautan dan pencarian berupa form GET ke "/" (diproses
// server lewat nilai awal), jadi tetap berfungsi.
export default function KatalogLayanan({ daftar, kategoriAwal = "", qAwal = "" }) {
  const [kategori, setKategori] = useState(kategoriAwal);
  const [q, setQ] = useState(qAwal); // isi kolom cari
  const [qCari, setQCari] = useState(qAwal); // kata kunci yang dipakai (setelah jeda)
  const [sudahDisaring, setSudahDisaring] = useState(false);
  // Kombinasi filter yang terakhir ditulis ke URL (awalnya: nilai dari URL saat dibuka).
  const terakhirRef = useRef(`${kategoriAwal}|${qAwal}`);

  // Jeda ~200 ms saat mengetik.
  useEffect(() => {
    if (q === qCari) return;
    const t = setTimeout(() => setQCari(q), JEDA_KETIK);
    return () => clearTimeout(t);
  }, [q, qCari]);

  // Perbarui URL tanpa memuat ulang dan tanpa melompat (tetap bisa dibagikan).
  useEffect(() => {
    const kunci = `${kategori}|${qCari}`;
    if (terakhirRef.current === kunci) return; // belum berubah (termasuk saat pertama dibuka)
    terakhirRef.current = kunci;
    setSudahDisaring(true);
    window.history.replaceState(null, "", urlBeranda(kategori, qCari.trim()));
  }, [kategori, qCari]);

  const hasil = useMemo(() => saring(daftar, kategori, qCari), [daftar, kategori, qCari]);
  const adaFilter = Boolean(kategori || q.trim());

  function pilihKategori(event, pilihan) {
    event.preventDefault(); // JS aktif: saring di browser, jangan pindah halaman
    setKategori(pilihan ?? "");
  }

  function cari(event) {
    event.preventDefault(); // Enter / tombol Cari: tanpa memuat ulang
    setQCari(q);
  }

  function reset(event) {
    event?.preventDefault();
    setKategori("");
    setQ("");
    setQCari("");
  }

  const ringkasan =
    `${hasil.length} layanan` +
    (kategori ? ` di ${kategori}` : "") +
    (qCari.trim() ? ` untuk “${qCari.trim()}”` : "");

  return (
    <div className="flex flex-col gap-7">
      <MunculSaatScroll className="flex flex-col gap-4">
        <form
          action="/"
          method="get"
          role="search"
          onSubmit={cari}
          className="flex flex-wrap items-center gap-3"
        >
          {kategori && <input type="hidden" name="kategori" value={kategori} />}
          <div className="flex h-[52px] min-w-0 flex-[1_1_320px] items-center gap-2.5 rounded-[14px] border border-garis bg-latar pr-1.5 pl-4 transition-[border-color,box-shadow] duration-200 focus-within:border-utama focus-within:ring-2 focus-within:ring-utama/20">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5 shrink-0 text-teks-lembut"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <label htmlFor="cari-layanan" className="sr-only">
              Cari layanan
            </label>
            <input
              id="cari-layanan"
              type="search"
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value.slice(0, 50))}
              maxLength={50}
              autoComplete="off"
              placeholder="Cari layanan, contoh: kulkas"
              className="h-full min-w-0 flex-1 bg-transparent text-base text-teks placeholder:text-teks-lembut focus:outline-none"
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-[10px] bg-utama px-[18px] text-sm font-bold text-white transition-colors duration-200 hover:bg-utama-gelap"
            >
              Cari
            </button>
          </div>
          {adaFilter && (
            <Tombol href="/" varian="garis" onClick={reset} className="h-[52px] rounded-[14px]">
              Reset
            </Tombol>
          )}
        </form>

        {/* Di HP chip bisa digeser ke samping; tepi kiri-kanan ikut melebar sampai tepi layar. */}
        <nav aria-label="Kategori layanan" className="-mx-[18px] overflow-x-auto px-[18px] pb-1 sm:mx-0 sm:px-0">
          <ul className="flex flex-nowrap gap-2 text-sm">
            {[null, ...KATEGORI_LAYANAN].map((pilihan) => {
              const aktif = (kategori || null) === pilihan;
              return (
                <li key={pilihan ?? "semua"} className="shrink-0">
                  <a
                    href={urlBeranda(pilihan, q.trim())}
                    onClick={(e) => pilihKategori(e, pilihan)}
                    aria-current={aktif ? "true" : undefined}
                    className={`inline-flex h-11 items-center whitespace-nowrap rounded-full border px-[18px] font-bold transition-colors duration-200 ${
                      aktif
                        ? "border-utama bg-utama text-white"
                        : "border-garis bg-latar text-teks hover:border-utama hover:text-utama"
                    }`}
                  >
                    {pilihan ?? "Semua"}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <p aria-live="polite" className="text-sm font-semibold text-teks-lembut">
          {ringkasan}
        </p>
      </MunculSaatScroll>

      {hasil.length === 0 ? (
        <div className="flex animate-pudar flex-col gap-4 rounded-2xl border border-garis bg-latar px-4 py-6">
          <p className="text-teks">Layanan tidak ditemukan. Coba kata lain atau tanyakan lewat WhatsApp.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TombolWhatsApp />
            <Tombol href="/" varian="garis" onClick={reset}>
              Reset
            </Tombol>
          </div>
        </div>
      ) : sudahDisaring ? (
        // Setelah menyaring: kartu langsung tampil dengan fade singkat (key berganti = fade diputar ulang).
        <div key={`${kategori}|${qCari}`} className="grid animate-pudar gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((produk) => (
            <div key={produk.id} className="grid">
              <KartuProduk produk={produk} />
            </div>
          ))}
        </div>
      ) : (
        // Saat halaman pertama dibuka: kartu muncul bergantian saat di-scroll.
        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((produk, urutan) => (
            <MunculSaatScroll key={produk.id} className="grid" style={jedaKartu(urutan)}>
              <KartuProduk produk={produk} />
            </MunculSaatScroll>
          ))}
        </div>
      )}
    </div>
  );
}
