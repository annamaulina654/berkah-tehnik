import NavAdmin from "@/components/NavAdmin";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";
import TombolCetak from "@/components/TombolCetak";
import LabelStatus from "@/components/LabelStatus";
import { requireAdmin } from "@/lib/supabase/admin";
import { LABEL_METODE, formatTanggal } from "@/lib/permintaan";
import {
  ambilPermintaanPeriode,
  bacaPeriode,
  formatTanggalLaporan,
  namaLayanan,
  pilihanPeriode,
  ringkasLaporan,
} from "@/lib/laporan";

export const metadata = { title: "Laporan | Admin Berkah Tehnik" };

const kelasKartu = "rounded-[18px] border border-garis bg-latar shadow-[0_12px_30px_-20px_rgb(11_46_89/0.35)] print:border-black/30 print:shadow-none";

export default async function HalamanLaporan({ searchParams }) {
  // Cek login dulu; semua data diambil dengan sesi admin (RLS berlaku), bukan secret key.
  const { supabase } = await requireAdmin();

  const { periode: periodeMentah } = await searchParams;
  const periode = bacaPeriode(periodeMentah);

  let daftar = [];
  let gagal = false;
  try {
    daftar = await ambilPermintaanPeriode(supabase, periode);
  } catch (err) {
    console.error("Laporan gagal dimuat:", err.message);
    gagal = true;
  }
  const ringkasan = ringkasLaporan(daftar);

  return (
    <div className="flex flex-col gap-6 py-8 print:gap-4 print:py-0 print:text-black">
      <NavAdmin />

      {/* Kop khusus cetak */}
      <header className="hidden border-b-2 border-black pb-3 print:block">
        <h1 className="text-xl font-extrabold">Laporan Permintaan Servis — Berkah Tehnik</h1>
        <p className="mt-1 text-sm">Periode: {periode.label}</p>
        <p className="text-sm">Dicetak: {formatTanggal(new Date().toISOString())} WIB</p>
      </header>

      <div className="flex flex-col gap-4 print:hidden">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-utama">Laporan</h1>
            <p className="mt-1 text-sm text-teks-lembut">Periode: {periode.label}</p>
          </div>
          {/* Tanpa JavaScript tetap jalan: form GET ke halaman ini. */}
          <form method="get" action="/admin/laporan" className="flex items-end gap-2">
            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              Periode
              <select
                name="periode"
                defaultValue={periode.kunci}
                className="min-h-11 rounded-lg border border-garis bg-latar px-3 text-base text-teks focus:border-utama focus:outline-none"
              >
                {pilihanPeriode(periode).map((p) => (
                  <option key={p.kunci} value={p.kunci}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="min-h-11 rounded-lg bg-utama px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-utama-gelap"
            >
              Tampilkan
            </button>
          </form>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          {/* <a> biasa (bukan Link) supaya tidak di-prefetch dan langsung mengunduh. */}
          <a
            href={`/admin/laporan/unduh?periode=${periode.kunci}`}
            download
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-utama px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-utama-gelap"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            Unduh Excel (CSV)
          </a>
          <TombolCetak />
        </div>
        <p className="text-xs text-teks-lembut">
          File berisi data pelanggan. Simpan dengan aman dan jangan dibagikan sembarangan.
        </p>
      </div>

      {gagal ? (
        <KeadaanKosong
          varian="gagal"
          ikon="peringatan"
          judul="Laporan gagal dimuat"
          pesan="Periksa koneksi internet, lalu muat ulang halaman."
          aksi={<TombolMuatUlang />}
        />
      ) : ringkasan.total === 0 ? (
        <KeadaanKosong
          ikon="daftar"
          judul="Belum ada permintaan di periode ini"
          pesan="Pilih periode lain untuk melihat laporan."
        />
      ) : (
        <>
          <section aria-labelledby="judul-ringkasan" className="flex flex-col gap-3">
            <h2 id="judul-ringkasan" className="text-lg font-extrabold">
              Ringkasan
            </h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 print:grid-cols-7 print:gap-2">
              <li className={`${kelasKartu} border-utama/40 p-4 print:p-2`}>
                <p className="text-sm font-semibold text-teks-lembut print:text-black">Total</p>
                <p className="text-3xl font-extrabold text-utama print:text-2xl print:text-black">{ringkasan.total}</p>
              </li>
              {ringkasan.status.map((s) => (
                <li key={s.label} className={`${kelasKartu} p-4 print:p-2`}>
                  <p className="text-sm font-semibold text-teks-lembut print:text-black">{s.label}</p>
                  <p className="text-3xl font-extrabold print:text-2xl">{s.jumlah}</p>
                </li>
              ))}
            </ul>

            <div className="grid gap-3 md:grid-cols-3 print:grid-cols-3">
              <TabelKecil judul="Per layanan" baris={ringkasan.layanan} />
              <TabelKecil judul="Per metode" baris={ringkasan.metode} />
              <TabelKecil judul="Per sumber" baris={ringkasan.sumber} />
            </div>
          </section>

          <section aria-labelledby="judul-daftar" className="flex flex-col gap-3">
            <h2 id="judul-daftar" className="text-lg font-extrabold">
              Daftar permintaan ({ringkasan.total})
            </h2>
            <div className={`${kelasKartu} overflow-x-auto print:overflow-visible`}>
              <table className="tabel-cetak w-full text-left text-sm print:text-xs">
                <thead className="border-b border-garis bg-permukaan/70 print:border-black print:bg-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold print:px-2 print:py-1.5">Nomor</th>
                    <th scope="col" className="px-4 py-3 font-semibold print:px-2 print:py-1.5">Tanggal</th>
                    <th scope="col" className="px-4 py-3 font-semibold print:px-2 print:py-1.5">Nama</th>
                    <th scope="col" className="px-4 py-3 font-semibold print:px-2 print:py-1.5">Layanan</th>
                    <th scope="col" className="px-4 py-3 font-semibold print:px-2 print:py-1.5">Metode</th>
                    <th scope="col" className="px-4 py-3 font-semibold print:px-2 print:py-1.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-garis print:divide-black/30">
                  {daftar.map((p) => (
                    <tr key={p.id}>
                      <td className="whitespace-nowrap px-4 py-2.5 font-mono font-semibold print:px-2 print:py-1">{p.kode}</td>
                      <td className="whitespace-nowrap px-4 py-2.5 print:px-2 print:py-1">{formatTanggalLaporan(p.created_at)}</td>
                      <td className="px-4 py-2.5 print:px-2 print:py-1">{p.nama}</td>
                      <td className="px-4 py-2.5 print:px-2 print:py-1">{namaLayanan(p)}</td>
                      <td className="px-4 py-2.5 print:px-2 print:py-1">{LABEL_METODE[p.metode] ?? p.metode}</td>
                      <td className="px-4 py-2.5 print:px-2 print:py-1">
                        <LabelStatus status={p.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function TabelKecil({ judul, baris }) {
  return (
    <div className={`${kelasKartu} overflow-hidden`}>
      <table className="tabel-cetak w-full text-left text-sm print:text-xs">
        <caption className="border-b border-garis px-4 py-2.5 text-left font-bold print:border-black print:px-2 print:py-1">
          {judul}
        </caption>
        <tbody className="divide-y divide-garis print:divide-black/30">
          {baris.map((b) => (
            <tr key={b.label}>
              <th scope="row" className="px-4 py-2 font-normal print:px-2 print:py-1">{b.label}</th>
              <td className="px-4 py-2 text-right font-bold tabular-nums print:px-2 print:py-1">{b.jumlah}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
