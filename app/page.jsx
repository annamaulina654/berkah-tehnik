import Link from "next/link";
import KartuProduk from "@/components/KartuProduk";
import Tombol from "@/components/Tombol";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import MunculSaatScroll from "@/components/MunculSaatScroll";
import Wadah from "@/components/Wadah";
import FilterLayanan, { DAFTAR_KATEGORI } from "@/components/FilterLayanan";
import { buatSupabaseServer } from "@/lib/supabase/server";
import { toko } from "@/lib/toko";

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

// ---------- Tampilan beranda (mengikuti docs/referensi-desain/beranda.html) ----------

const pesanWhatsApp = `Halo ${toko.nama}, saya ingin bertanya tentang layanan servis. Keluhan saya: `;
const tautanWhatsApp = `https://wa.me/${toko.nomorWhatsApp}?text=${encodeURIComponent(pesanWhatsApp)}`;

// Tombol besar di bagian berlatar biru tua (hero dan ajakan penutup).
const kelasTombol =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-[22px] text-[15px] font-bold transition-[transform,box-shadow,background-color] duration-200 ease-out focus-visible:outline-white motion-safe:hover:-translate-y-0.5 sm:w-auto";
const kelasTombolAksen = `${kelasTombol} bg-aksen text-utama-gelap shadow-[0_8px_20px_-8px_rgb(20_184_196/0.7)]`;
const kelasTombolGarisPutih = `${kelasTombol} border-[1.5px] border-white/45 text-white hover:bg-white/10`;

// Label kecil di atas judul bagian. Teks turquoise tua (harga) supaya terbaca di latar terang.
const kelasLabel = "text-sm font-extrabold text-harga";
const kelasJudulBagian = "mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-teks sm:text-4xl";

function Ikon({ children, className = "h-5 w-5", tebal = 2 }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={tebal}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

const centang = <path d="m5 12.5 4.2 4L19 7" />;
const pin = (
  <>
    <circle cx="12" cy="10" r="3" />
    <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
  </>
);
const perisai = (
  <>
    <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z" />
    <path d="m9 12 2 2 4-4" />
  </>
);

const jaminan = ["Teknisi datang ke lokasi", "Bisa dibawa ke tempat servis", "Garansi sesuai kerusakan"];

const keunggulan = [
  { judul: "Datang ke lokasi", teks: "Bangkalan & Surabaya", ikon: pin },
  {
    judul: "Bisa dibawa",
    teks: "Ke tempat servis",
    ikon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
  },
  {
    judul: "Konsultasi dulu",
    teks: "Ceritakan keluhannya",
    ikon: (
      <>
        <path d="M21 12a9 9 0 1 1-9-9" />
        <path d="M21 3v6h-6" />
      </>
    ),
  },
  { judul: "Bergaransi", teks: "Sesuai jenis kerusakan", ikon: perisai },
];

const langkahKerja = [
  {
    judul: "Ajukan atau chat",
    teks: "Isi formulir Ajukan servis atau kirim pesan WhatsApp berisi keluhan barang.",
  },
  {
    judul: "Pemilik menghubungi",
    teks: "Keluhan dicek, lalu jadwal dan cara pelayanan disepakati bersama.",
  },
  {
    judul: "Barang diperbaiki",
    teks: "Teknisi datang ke lokasi, atau barang diperbaiki di tempat servis.",
  },
];

const kota = [
  { nama: "Bangkalan", teks: "Kmp. Pangloros, Desa Ba'engas, Kec. Labang" },
  { nama: "Surabaya", teks: "Kunjungan teknisi sesuai jadwal" },
];

const caraPelayanan = [
  { judul: "Teknisi datang ke lokasi", teks: "Cocok untuk AC, kulkas, dan mesin cuci." },
  { judul: "Barang dibawa ke tempat servis", teks: "Cocok untuk magic com, blender, dan kipas." },
  { judul: "Konsultasi dulu", teks: "Ceritakan kerusakannya, lalu tentukan bersama." },
];

// Jeda muncul bergantian untuk 6 kartu pertama; kartu berikutnya tanpa jeda.
function jedaKartu(urutan) {
  return urutan < 6 ? { animationDelay: `${urutan * 80}ms` } : undefined;
}

// Ilustrasi unit AC dengan garis angin, roda gigi berputar, dan dua kartu melayang.
// Murni hiasan (isi kartunya sudah ada di poin centang), jadi disembunyikan dari pembaca layar.
function IlustrasiAC() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex aspect-[1/0.92] w-full max-w-[440px] items-center justify-center rounded-[28px] border border-white/15 lg:max-w-none"
      style={{
        background: "linear-gradient(160deg, rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.03))",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        className="absolute -top-[60px] -right-[60px] w-[260px] animate-putar text-white opacity-[0.09]"
      >
        <path d="M43 4h14l2 12 8 3 10-7 10 10-7 10 3 8 12 2v14l-12 2-3 8 7 10-10 10-10-7-8 3-2 12H43l-2-12-8-3-10 7-10-10 7-10-3-8-12-2V43l12-2 3-8-7-10 10-10 10 7 8-3Zm7 26a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z" />
      </svg>

      <div className="w-[72%] rounded-[22px] bg-white px-[26px] pt-[26px] pb-[22px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]">
        <div className="relative h-[84px] rounded-[14px] border border-garis bg-linear-to-b from-white to-permukaan">
          <span className="absolute top-4 right-[18px] h-[9px] w-[9px] rounded-full bg-aksen ring-4 ring-aksen/20" />
          <span className="absolute right-[18px] bottom-4 left-[18px] h-[5px] rounded-sm bg-slate-300" />
        </div>
        <div className="mx-2.5 mt-[18px] flex flex-col gap-2.5">
          {["w-full", "w-4/5", "w-3/5"].map((lebar, i) => (
            <span
              key={lebar}
              className={`block h-[5px] ${lebar} animate-hembus rounded-[5px] bg-linear-to-r from-aksen to-aksen/0`}
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>

      <KartuApung
        className="bottom-[18px] left-2 sm:bottom-[54px] sm:-left-7"
        judul="Datang ke rumah"
        teks="Sesuai jadwal yang disepakati"
        ikon={<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />}
      />
      <KartuApung
        className="top-4 right-2 sm:top-10 sm:-right-5"
        jeda="1.2s"
        judul="Bergaransi"
        teks="Sesuai jenis kerusakan"
        ikon={perisai}
      />
    </div>
  );
}

function KartuApung({ className, jeda, judul, teks, ikon }) {
  return (
    <div
      className={`absolute flex animate-apung items-center gap-3 rounded-2xl bg-white px-3 py-2.5 text-[12.5px] font-bold text-teks shadow-[0_18px_40px_-16px_rgb(0_0_0/0.45)] sm:px-4 sm:py-3 sm:text-[13.5px] ${className}`}
      style={jeda ? { animationDelay: jeda } : undefined}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-aksen-lembut text-utama sm:h-[38px] sm:w-[38px]">
        <Ikon>{ikon}</Ikon>
      </span>
      <span>
        {judul}
        <small className="block text-xs font-medium text-teks-lembut">{teks}</small>
      </span>
    </div>
  );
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
    <>
      {/* 1. HERO */}
      <section
        aria-labelledby="judul-hero"
        className="relative overflow-hidden pt-12 pb-[110px] text-white lg:pt-20 lg:pb-[130px]"
        style={{
          background:
            "radial-gradient(1200px 500px at 85% 10%, var(--color-utama-terang) 0%, transparent 60%), linear-gradient(135deg, var(--color-utama) 0%, var(--color-utama-gelap) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <Wadah className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <MunculSaatScroll>
            <p className="inline-flex items-center gap-2 rounded-full border border-aksen/40 bg-aksen/15 px-3.5 py-[7px] text-[13px] font-bold text-aksen-lembut">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aksen ring-4 ring-aksen/25" />
              Melayani Bangkalan &amp; Surabaya
            </p>
            <h1
              id="judul-hero"
              className="mt-5 mb-[18px] text-[32px] font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Servis AC &amp; Elektronik Rumah Tangga,{" "}
              <span className="text-aksen">bisa datang ke rumah</span>
            </h1>
            <p className="max-w-[520px] text-base text-white/80 sm:text-lg">
              Pasang dan servis AC, kulkas, mesin cuci, hingga peralatan dapur. Ceritakan keluhannya,
              pemilik {toko.nama} akan menghubungi untuk cek dan jadwal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/ajukan" className={kelasTombolAksen}>
                Ajukan servis
                <Ikon tebal={2.2}>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </Ikon>
              </Link>
              <a href={tautanWhatsApp} target="_blank" rel="noopener noreferrer" className={kelasTombolGarisPutih}>
                Chat WhatsApp
              </a>
            </div>
            <ul className="mt-[34px] flex flex-col gap-3 text-sm font-semibold text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-[22px]">
              {jaminan.map((teks) => (
                <li key={teks} className="flex items-center gap-2">
                  <Ikon tebal={2.4} className="h-5 w-5 text-aksen">
                    {centang}
                  </Ikon>
                  {teks}
                </li>
              ))}
            </ul>
          </MunculSaatScroll>

          <IlustrasiAC />
        </Wadah>
      </section>

      {/* 2. PITA KEUNGGULAN (menumpuk di bawah hero) */}
      <div className="relative z-10 -mt-[62px]">
        <Wadah>
          <MunculSaatScroll
            as="ul"
            aria-label="Keunggulan"
            className="grid gap-px overflow-hidden rounded-[22px] border border-garis bg-garis shadow-[0_24px_60px_-24px_rgb(11_46_89/0.35)] sm:grid-cols-2 lg:grid-cols-4"
          >
            {keunggulan.map((item) => (
              <li key={item.judul} className="flex gap-3.5 bg-latar px-5 py-[18px] sm:px-6 sm:py-[26px]">
                <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] bg-aksen-lembut text-utama">
                  <Ikon>{item.ikon}</Ikon>
                </span>
                <div>
                  <p className="text-[15px] font-bold text-teks">{item.judul}</p>
                  <p className="text-[13.5px] text-teks-lembut">{item.teks}</p>
                </div>
              </li>
            ))}
          </MunculSaatScroll>
        </Wadah>
      </div>

      {/* 3. LAYANAN. id "judul-produk" tetap dipakai untuk aria-labelledby. */}
      <section
        id="layanan"
        aria-labelledby="judul-produk"
        className="-mt-10 bg-permukaan pt-[104px] pb-16 sm:pt-[136px] sm:pb-24"
      >
        <Wadah className="flex flex-col gap-7">
          <MunculSaatScroll className="flex flex-col gap-7">
            <div>
              <p className={kelasLabel}>Layanan kami</p>
              <h2 id="judul-produk" className={kelasJudulBagian}>
                Barang apa yang perlu diservis?
              </h2>
              <p className="mt-2.5 max-w-[520px] text-teks-lembut">
                Pilih kategori atau cari layanan. Harga menyesuaikan kerusakan dan dicek dulu oleh
                teknisi.
              </p>
            </div>
            <FilterLayanan kategori={kategori} q={q} />
          </MunculSaatScroll>

          {gagal ? (
            <p role="alert" className="rounded-2xl border border-bahaya bg-latar px-4 py-6 text-bahaya">
              Layanan gagal dimuat. Coba muat ulang halaman.
            </p>
          ) : daftarLayanan.length === 0 && adaFilter ? (
            <div className="flex flex-col gap-4 rounded-2xl border border-garis bg-latar px-4 py-6">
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
            <p className="rounded-2xl border border-garis bg-latar px-4 py-6 text-teks">Belum ada layanan</p>
          ) : (
            <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {daftarLayanan.map((produk, urutan) => (
                <MunculSaatScroll key={produk.id} className="grid" style={jedaKartu(urutan)}>
                  <KartuProduk produk={produk} />
                </MunculSaatScroll>
              ))}
            </div>
          )}
        </Wadah>
      </section>

      {/* 4. CARA KERJA */}
      <section id="cara-kerja" aria-labelledby="judul-cara-kerja" className="py-16 sm:py-24">
        <Wadah>
          <MunculSaatScroll className="mx-auto mb-12 max-w-[620px] text-center">
            <p className={kelasLabel}>Cara kerja</p>
            <h2 id="judul-cara-kerja" className={kelasJudulBagian}>
              Tiga langkah, tanpa ribet
            </h2>
            <p className="mx-auto mt-2.5 max-w-[520px] text-teks-lembut">
              Ajukan dari website atau langsung chat. Jadwal dan harga dibicarakan dulu bersama
              pemilik.
            </p>
          </MunculSaatScroll>

          <MunculSaatScroll as="ol" className="relative grid gap-8 sm:grid-cols-3 sm:gap-7">
            {/* Garis putus-putus penghubung langkah (layar lebar saja). */}
            <span
              aria-hidden="true"
              className="absolute top-[34px] right-[16%] left-[16%] hidden border-t-2 border-dashed border-slate-300 sm:block"
            />
            {langkahKerja.map((langkah, i) => (
              <li key={langkah.judul} className="relative px-3 text-center">
                <span
                  aria-hidden="true"
                  className={`mx-auto mb-5 flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 text-2xl font-extrabold ring-8 ring-latar ${
                    i === 0 ? "border-utama bg-utama text-white" : "border-aksen bg-latar text-utama"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mb-1.5 text-lg font-extrabold text-teks">
                  <span className="sr-only">Langkah {i + 1}: </span>
                  {langkah.judul}
                </h3>
                <p className="text-[15px] text-teks-lembut">{langkah.teks}</p>
              </li>
            ))}
          </MunculSaatScroll>
        </Wadah>
      </section>

      {/* 5. WILAYAH & METODE */}
      <section id="wilayah" aria-labelledby="judul-wilayah" className="bg-permukaan py-16 sm:py-24">
        <Wadah className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <MunculSaatScroll>
            <p className={kelasLabel}>Wilayah layanan</p>
            <h2 id="judul-wilayah" className={kelasJudulBagian}>
              Melayani Bangkalan dan Surabaya
            </h2>
            <p className="mt-2.5 max-w-[460px] text-teks-lembut">
              Tempat servis berada di Labang, Bangkalan. Untuk kunjungan, jadwal disepakati lewat
              WhatsApp.
            </p>
            <ul className="mt-7 grid gap-3.5">
              {kota.map((k) => (
                <li
                  key={k.nama}
                  className="flex items-center gap-3.5 rounded-2xl border border-garis bg-latar px-[18px] py-4"
                >
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-aksen-lembut text-utama">
                    <Ikon>{pin}</Ikon>
                  </span>
                  <div>
                    <p className="font-bold text-teks">{k.nama}</p>
                    <p className="text-sm text-teks-lembut">{k.teks}</p>
                  </div>
                </li>
              ))}
            </ul>
          </MunculSaatScroll>

          <MunculSaatScroll className="relative overflow-hidden rounded-3xl bg-utama p-7 text-white sm:p-[34px]">
            <h3 className="mb-[18px] text-[22px] font-extrabold">Pilih cara pelayanan</h3>
            <ul>
              {caraPelayanan.map((c) => (
                <li key={c.judul} className="flex gap-3 border-t border-white/10 py-3.5 text-white/80">
                  <Ikon tebal={2.4} className="mt-0.5 h-5 w-5 text-aksen">
                    {centang}
                  </Ikon>
                  <div>
                    <p className="font-bold text-white">{c.judul}</p>
                    {c.teks}
                  </div>
                </li>
              ))}
            </ul>
          </MunculSaatScroll>
        </Wadah>
      </section>

      {/* 6. AJAKAN PENUTUP */}
      <section aria-labelledby="judul-ajakan" className="bg-permukaan pb-16 sm:pb-24">
        <Wadah>
          <MunculSaatScroll
            className="relative flex flex-col items-start gap-8 overflow-hidden rounded-[28px] px-7 py-10 text-white lg:flex-row lg:items-center lg:justify-between lg:p-14"
            style={{
              background: "linear-gradient(120deg, var(--color-utama) 0%, var(--color-utama-terang) 100%)",
            }}
          >
            <span
              aria-hidden="true"
              className="absolute -right-20 -bottom-[120px] h-[340px] w-[340px] rounded-full"
              style={{ background: "radial-gradient(rgb(20 184 196 / 0.35), transparent 65%)" }}
            />
            <div className="relative">
              <h2 id="judul-ajakan" className="text-[26px] font-extrabold leading-tight tracking-tight sm:text-[34px]">
                Ada barang elektronik yang rusak?
              </h2>
              <p className="mt-2.5 text-white/80">
                Ceritakan keluhannya sekarang. Pemilik {toko.nama} akan menghubungi Anda.
              </p>
            </div>
            <div className="relative flex w-full shrink-0 flex-wrap gap-3.5 lg:w-auto">
              <Link href="/ajukan" className={kelasTombolAksen}>
                Ajukan servis
              </Link>
              <a href={tautanWhatsApp} target="_blank" rel="noopener noreferrer" className={kelasTombolGarisPutih}>
                Chat WhatsApp
              </a>
            </div>
          </MunculSaatScroll>
        </Wadah>
      </section>
    </>
  );
}
