import KartuProduk from "@/components/KartuProduk";
import Tombol from "@/components/Tombol";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import TombolChatWhatsApp from "@/components/TombolChatWhatsApp";
import MunculSaatScroll from "@/components/MunculSaatScroll";
import GarisAngin from "@/components/GarisAngin";
import FilterLayanan, { DAFTAR_KATEGORI } from "@/components/FilterLayanan";
import { buatSupabaseServer } from "@/lib/supabase/server";
import { toko } from "@/lib/toko";
import Wadah from "@/components/Wadah";

// Selalu ambil data terbaru dari database setiap kali halaman dibuka.
export const dynamic = "force-dynamic";

// Nilai query URL bisa berupa array (?q=a&q=b); ambil yang pertama.
function ambilParam(nilai) {
  return (Array.isArray(nilai) ? nilai[0] : nilai) ?? "";
}

// Escape karakter khusus ilike (\ % _) dan buang * (wildcard PostgREST),
// supaya kata kunci dicari apa adanya.
function polaIlike(q) {
  const aman = q.replace(/\*/g, "").replace(/[\\%_]/g, (k) => `\\${k}`);
  return `%${aman}%`;
}

async function ambilDaftarLayanan({ kategori, q }) {
  try {
    const supabase = buatSupabaseServer();
    let query = supabase
      .from("produk")
      .select("id, nama, harga, foto_url, kategori")
      .order("id", { ascending: true });

    if (kategori) query = query.eq("kategori", kategori);
    if (q) query = query.ilike("nama", polaIlike(q));

    const { data, error } = await query;

    if (error) {
      console.error("Gagal memuat layanan:", error.message);
      return { daftar: [], gagal: true };
    }
    return { daftar: data ?? [], gagal: false };
  } catch (err) {
    console.error("Gagal memuat layanan:", err.message);
    return { daftar: [], gagal: true };
  }
}

// Ikon kecil untuk poin keunggulan di hero (dekorasi, teks di sebelahnya sudah menjelaskan).
const ikon = {
  lokasi: (
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
  ),
  bengkel: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.2-.6-.6-2.2 2.2-2.6Z" />
  ),
  garansi: <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Zm-3.5 9 2.5 2.5 4.5-4.5" />,
};

const poinHero = [
  { ikon: "lokasi", teks: "Teknisi datang ke lokasi" },
  { ikon: "bengkel", teks: "Bisa dibawa ke tempat servis" },
  { ikon: "garansi", teks: "Garansi sesuai jenis kerusakan" },
];

const langkahKerja = [
  "Ajukan servis atau chat WhatsApp",
  "Pemilik menghubungi untuk cek keluhan dan jadwal",
  "Teknisi datang atau barang diperbaiki di tempat servis",
];

// Jeda muncul bergantian untuk 6 kartu pertama; kartu berikutnya tanpa jeda.
function jedaKartu(urutan) {
  return urutan < 6 ? { animationDelay: `${urutan * 80}ms` } : undefined;
}

export default async function HalamanKatalog({ searchParams }) {
  const params = await searchParams;
  const kategoriMentah = ambilParam(params.kategori);
  // Kategori di luar daftar diabaikan.
  const kategori = DAFTAR_KATEGORI.includes(kategoriMentah) ? kategoriMentah : "";
  const q = ambilParam(params.q).trim().slice(0, 50);
  const adaFilter = Boolean(kategori || q);

  const { daftar: daftarLayanan, gagal } = await ambilDaftarLayanan({ kategori, q });

  return (
    <Wadah className="flex flex-col gap-16 py-6 sm:gap-20 sm:py-8">
      {/* 1. Hero */}
      <MunculSaatScroll
        as="section"
        aria-labelledby="judul-hero"
        className="relative overflow-hidden rounded-3xl border border-aksen-lembut bg-linear-to-br from-latar via-latar to-aksen-lembut px-5 py-10 sm:px-10 sm:py-14"
      >
        <GarisAngin className="absolute -right-6 top-6 w-28 opacity-50 sm:right-6 sm:top-1/2 sm:w-56 sm:-translate-y-1/2 sm:opacity-70" />

        <div className="relative max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-garis bg-latar px-3 py-1 text-xs font-semibold text-utama">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aksen" />
            Bangkalan &amp; Surabaya
          </p>
          <h1
            id="judul-hero"
            className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-utama sm:text-5xl"
          >
            Servis AC &amp; Elektronik Rumah Tangga
          </h1>
          <p className="mt-3 max-w-xl text-base text-teks sm:text-lg">{toko.tagline}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Tombol href="/ajukan">Ajukan servis</Tombol>
            <TombolChatWhatsApp />
          </div>

          <ul className="mt-8 grid gap-3 text-sm text-teks sm:grid-cols-3">
            {poinHero.map((poin) => (
              <li key={poin.teks} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-latar text-utama shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    {ikon[poin.ikon]}
                  </svg>
                </span>
                {poin.teks}
              </li>
            ))}
          </ul>
        </div>
      </MunculSaatScroll>

      {/* 2. Layanan kami. id "judul-produk" dipertahankan untuk tautan footer. */}
      <section id="layanan" aria-labelledby="judul-produk" className="flex flex-col gap-5">
        <MunculSaatScroll className="flex flex-col gap-5">
          <div>
            <h2 id="judul-produk" className="text-2xl font-extrabold tracking-tight text-utama">
              Layanan kami
            </h2>
            <p className="mt-1 text-teks-lembut">
              Pilih kategori atau cari layanan yang kamu butuhkan.
            </p>
          </div>
          <FilterLayanan kategori={kategori} q={q} />
        </MunculSaatScroll>
        {gagal ? (
          <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
            Layanan gagal dimuat. Coba muat ulang halaman.
          </p>
        ) : daftarLayanan.length === 0 && adaFilter ? (
          <div className="flex flex-col gap-4 rounded-2xl bg-permukaan px-4 py-6">
            <p className="text-teks">
              Layanan tidak ditemukan. Coba kata lain atau tanyakan lewat WhatsApp.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <TombolWhatsApp />
              <Tombol href="/" varian="garis">
                Reset
              </Tombol>
            </div>
          </div>
        ) : daftarLayanan.length === 0 ? (
          <p className="rounded-2xl bg-permukaan px-4 py-6 text-teks">Belum ada layanan</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {daftarLayanan.map((produk, urutan) => (
              <MunculSaatScroll key={produk.id} className="grid" style={jedaKartu(urutan)}>
                <KartuProduk produk={produk} />
              </MunculSaatScroll>
            ))}
          </div>
        )}
      </section>

      {/* 3. Cara kerja */}
      <MunculSaatScroll as="section" id="cara-kerja" aria-labelledby="judul-cara-kerja" className="flex flex-col gap-5">
        <h2 id="judul-cara-kerja" className="text-2xl font-extrabold tracking-tight text-utama">
          Cara kerja
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {langkahKerja.map((langkah, i) => (
            <li
              key={langkah}
              className="flex items-start gap-4 rounded-2xl border border-garis bg-latar p-5 md:flex-col"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-utama text-base font-extrabold text-white"
              >
                {i + 1}
              </span>
              <p className="font-semibold leading-snug text-teks">
                <span className="sr-only">Langkah {i + 1}: </span>
                {langkah}
              </p>
            </li>
          ))}
        </ol>
      </MunculSaatScroll>

      {/* 4. Ajakan penutup */}
      <MunculSaatScroll
        as="section"
        aria-labelledby="judul-ajakan"
        className="flex flex-col items-start gap-5 rounded-3xl bg-utama px-5 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between"
      >
        <h2 id="judul-ajakan" className="max-w-md text-2xl font-extrabold tracking-tight sm:text-3xl">
          Ada barang elektronik yang rusak?
        </h2>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Tombol href="/ajukan" varian="garis" className="border-latar focus-visible:outline-white!">
            Ajukan servis
          </Tombol>
          <TombolChatWhatsApp className="focus-visible:outline-white!" />
        </div>
      </MunculSaatScroll>
    </Wadah>
  );
}
