"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import LabelStatus from "@/components/LabelStatus";
import Tombol from "@/components/Tombol";
import { LABEL_METODE, LABEL_SUMBER, LABEL_STATUS, STATUS, formatTanggal } from "@/lib/permintaan";
import KeadaanKosong from "@/components/KeadaanKosong";

const JEDA_KETIK = 200; // ms

function urlDaftar(status, q) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (q) params.set("q", q);
  const query = params.toString();
  return query ? `/admin/permintaan?${query}` : "/admin/permintaan";
}

// Nomor tanpa spasi/tanda hubung dan tanpa awalan +62 / 62 / 0, supaya
// "0857 1234", "62857..." dan "+62857..." sama-sama menjadi "8571234...".
function intiNomor(teks) {
  return String(teks ?? "").replace(/\D/g, "").replace(/^(62|0)/, "");
}

// Cocok jika nama atau kode mengandung kata kunci (tanpa peka huruf besar/kecil),
// atau nomor WhatsApp mengandung angka yang diketik (hanya jika kata kunci berupa nomor).
function cocokCari(p, kunci) {
  if (!kunci) return true;
  const kecil = kunci.toLowerCase();
  if (p.nama?.toLowerCase().includes(kecil)) return true;
  if (p.kode?.toLowerCase().includes(kecil)) return true;
  if (/^[\d\s+().-]+$/.test(kunci)) {
    const nomor = intiNomor(kunci);
    if (nomor && intiNomor(p.telepon).includes(nomor)) return true;
  }
  return false;
}

// Daftar permintaan admin dengan filter status dan pencarian di browser.
// Data (maks. 500 terbaru) sudah diambil server dengan sesi admin; menyaring tidak
// meminta data baru. Tanpa JavaScript: tombol status berupa tautan dan pencarian
// berupa form GET, nilai awalnya dibaca server dari URL.
export default function DaftarPermintaan({ daftar, statusAwal = "", qAwal = "" }) {
  const [status, setStatus] = useState(statusAwal);
  const [q, setQ] = useState(qAwal);
  const [qCari, setQCari] = useState(qAwal);
  const [sudahDisaring, setSudahDisaring] = useState(false);
  const terakhirRef = useRef(`${statusAwal}|${qAwal}`);

  useEffect(() => {
    if (q === qCari) return;
    const t = setTimeout(() => setQCari(q), JEDA_KETIK);
    return () => clearTimeout(t);
  }, [q, qCari]);

  // Perbarui URL tanpa memuat ulang dan tanpa melompat.
  useEffect(() => {
    const kunci = `${status}|${qCari}`;
    if (terakhirRef.current === kunci) return;
    terakhirRef.current = kunci;
    setSudahDisaring(true);
    window.history.replaceState(null, "", urlDaftar(status, qCari.trim()));
  }, [status, qCari]);

  const kunci = qCari.trim();
  // Hasil pencarian (sebelum filter status), dipakai juga untuk angka di tombol status.
  const hasilCari = useMemo(() => daftar.filter((p) => cocokCari(p, kunci)), [daftar, kunci]);
  const jumlahPerStatus = useMemo(() => {
    const jumlah = Object.fromEntries(STATUS.map((s) => [s, 0]));
    hasilCari.forEach((p) => {
      if (p.status in jumlah) jumlah[p.status]++;
    });
    return jumlah;
  }, [hasilCari]);
  const hasil = status ? hasilCari.filter((p) => p.status === status) : hasilCari;
  const adaFilter = Boolean(status || q.trim());

  function pilihStatus(event, pilihan) {
    event.preventDefault();
    setStatus(pilihan);
  }

  function cari(event) {
    event.preventDefault();
    setQCari(q);
  }

  function reset(event) {
    event?.preventDefault();
    setStatus("");
    setQ("");
    setQCari("");
  }

  const tombolStatus = [
    { nilai: "", label: "Semua", jumlah: hasilCari.length },
    ...STATUS.map((s) => ({ nilai: s, label: LABEL_STATUS[s], jumlah: jumlahPerStatus[s] })),
  ];

  if (daftar.length === 0) {
    return (
      <KeadaanKosong
        ikon="kotak-masuk"
        judul="Belum ada permintaan"
        pesan="Permintaan dari website atau yang Anda catat akan muncul di sini."
        aksi={<Tombol href="/admin/permintaan/baru">Catat permintaan</Tombol>}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        action="/admin/permintaan"
        method="get"
        role="search"
        onSubmit={cari}
        className="flex flex-wrap items-center gap-3"
      >
        {status && <input type="hidden" name="status" value={status} />}
        <div className="flex h-12 min-w-0 flex-[1_1_320px] items-center gap-2.5 rounded-xl border border-garis bg-latar pr-1.5 pl-3.5 transition-[border-color,box-shadow] duration-200 focus-within:border-utama focus-within:ring-2 focus-within:ring-utama/20">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5 shrink-0 text-teks-lembut">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <label htmlFor="cari-permintaan" className="sr-only">
            Cari nama, nomor permintaan, atau WhatsApp
          </label>
          <input
            id="cari-permintaan"
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value.slice(0, 50))}
            maxLength={50}
            autoComplete="off"
            placeholder="Cari nama, nomor permintaan, atau WhatsApp"
            className="h-full min-w-0 flex-1 bg-transparent text-base text-teks placeholder:text-teks-lembut focus:outline-none"
          />
          <button
            type="submit"
            className="h-9 shrink-0 rounded-lg bg-utama px-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-utama-gelap"
          >
            Cari
          </button>
        </div>
        {adaFilter && (
          <Tombol href="/admin/permintaan" varian="garis" onClick={reset} className="h-12">
            Reset
          </Tombol>
        )}
      </form>

      {/* Di HP tombol status bisa digeser ke samping. */}
      <nav aria-label="Filter status" className="-mx-[18px] overflow-x-auto px-[18px] pb-1 sm:mx-0 sm:px-0">
        <ul className="flex flex-nowrap gap-2 text-sm sm:flex-wrap">
          {tombolStatus.map((t) => {
            const aktif = status === t.nilai;
            return (
              <li key={t.nilai || "semua"} className="shrink-0">
                <a
                  href={urlDaftar(t.nilai, q.trim())}
                  onClick={(e) => pilihStatus(e, t.nilai)}
                  aria-current={aktif ? "true" : undefined}
                  className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-3.5 font-semibold transition-colors duration-200 ${
                    aktif ? "border-utama bg-utama text-white" : "border-garis bg-latar text-teks hover:border-utama"
                  }`}
                >
                  {t.label} ({t.jumlah})
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <p aria-live="polite" className="text-sm font-semibold text-teks-lembut">
        {hasil.length} permintaan
      </p>

      {hasil.length === 0 ? (
        <KeadaanKosong
          ikon="cari"
          judul="Tidak ada permintaan yang cocok"
          pesan="Coba kata lain atau pilih status lain."
          aksi={
            <Tombol href="/admin/permintaan" varian="garis" onClick={reset}>
              Reset
            </Tombol>
          }
        />
      ) : (
        // key berganti saat filter berubah = fade singkat diputar ulang (mati saat reduced motion).
        <div key={sudahDisaring ? `${status}|${kunci}` : "awal"} className={sudahDisaring ? "animate-pudar" : undefined}>
          {/* HP: kartu */}
          <ul className="flex flex-col gap-3 md:hidden">
            {hasil.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/admin/permintaan/${p.id}`}
                  className="flex flex-col gap-1.5 rounded-2xl border border-garis bg-latar p-4 hover:border-utama"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-semibold">{p.nama}</span>
                    <LabelStatus status={p.status} />
                  </div>
                  <span className="text-sm">{p.produk?.nama ?? "Layanan dihapus"}</span>
                  <span className="text-sm text-teks-lembut">
                    {p.telepon} · {LABEL_METODE[p.metode]} · {LABEL_SUMBER[p.sumber]}
                  </span>
                  <span className="text-xs text-teks-lembut">
                    <span className="font-mono font-semibold text-teks">{p.kode}</span> · {formatTanggal(p.created_at)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Layar lebar: tabel */}
          <div className="hidden overflow-x-auto rounded-2xl border border-garis md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-permukaan">
                <tr>
                  <th className="px-4 py-3 font-semibold">No. permintaan</th>
                  <th className="px-4 py-3 font-semibold">Masuk</th>
                  <th className="px-4 py-3 font-semibold">Nama</th>
                  <th className="px-4 py-3 font-semibold">WhatsApp</th>
                  <th className="px-4 py-3 font-semibold">Layanan</th>
                  <th className="px-4 py-3 font-semibold">Metode</th>
                  <th className="px-4 py-3 font-semibold">Sumber</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {hasil.map((p) => (
                  <tr key={p.id} className="border-t border-garis">
                    <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold">{p.kode}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-teks-lembut">{formatTanggal(p.created_at)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/permintaan/${p.id}`} className="font-semibold text-utama underline underline-offset-4">
                        {p.nama}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">{p.telepon}</td>
                    <td className="px-4 py-3">{p.produk?.nama ?? "Layanan dihapus"}</td>
                    <td className="px-4 py-3">{LABEL_METODE[p.metode]}</td>
                    <td className="px-4 py-3">{LABEL_SUMBER[p.sumber]}</td>
                    <td className="px-4 py-3">
                      <LabelStatus status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
