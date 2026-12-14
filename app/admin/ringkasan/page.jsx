import Link from "next/link";
import NavAdmin from "@/components/NavAdmin";
import Tombol from "@/components/Tombol";
import TombolNotifikasi from "@/components/TombolNotifikasi";
import { requireAdmin } from "@/lib/supabase/admin";
import { LABEL_METODE, formatTanggal } from "@/lib/permintaan";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";

export const metadata = { title: "Ringkasan | Admin Berkah Tehnik" };

// Awal dan akhir bulan berjalan menurut WIB (Asia/Jakarta, UTC+7, tanpa jam musim panas),
// dalam bentuk ISO UTC untuk dibandingkan dengan created_at.
function rentangBulanIniWIB(sekarang = new Date()) {
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "numeric",
  }).formatToParts(sekarang);
  const tahun = Number(bagian.find((b) => b.type === "year").value);
  const bulan = Number(bagian.find((b) => b.type === "month").value); // 1-12
  const SELISIH_WIB = 7 * 60 * 60 * 1000;
  const awal = new Date(Date.UTC(tahun, bulan - 1, 1) - SELISIH_WIB);
  const akhir = new Date(Date.UTC(tahun, bulan, 1) - SELISIH_WIB);
  return { awal: awal.toISOString(), akhir: akhir.toISOString() };
}

// Hitung di database (head: true, tanpa mengambil baris). null = gagal.
async function hitung(query) {
  try {
    const { count, error } = await query;
    if (error) throw new Error(error.message);
    return count ?? 0;
  } catch (err) {
    console.error("Gagal menghitung ringkasan:", err.message);
    return null;
  }
}

export default async function HalamanRingkasan() {
  // Cek login dulu; semua query di bawah memakai sesi admin (RLS berlaku), bukan secret key.
  const { supabase } = await requireAdmin();

  const hitungPermintaan = () =>
    supabase.from("permintaan_servis").select("id", { count: "exact", head: true });
  const { awal, akhir } = rentangBulanIniWIB();

  const [menunggu, dijadwalkan, dikerjakan, selesaiBulanIni, jumlahLayanan, terbaru] =
    await Promise.all([
      hitung(hitungPermintaan().eq("status", "menunggu")),
      hitung(hitungPermintaan().eq("status", "dijadwalkan")),
      hitung(hitungPermintaan().eq("status", "dikerjakan")),
      hitung(
        hitungPermintaan().eq("status", "selesai").gte("created_at", awal).lt("created_at", akhir)
      ),
      hitung(supabase.from("produk").select("id", { count: "exact", head: true })),
      supabase
        .from("permintaan_servis")
        .select("id, kode, created_at, nama, metode, produk(nama)")
        .eq("status", "menunggu")
        .order("created_at", { ascending: false })
        .limit(5)
        .then(
          ({ data, error }) => {
            if (error) console.error("Gagal memuat permintaan terbaru:", error.message);
            return { daftar: data ?? [], gagal: Boolean(error) };
          },
          (err) => {
            console.error("Gagal memuat permintaan terbaru:", err.message);
            return { daftar: [], gagal: true };
          }
        ),
    ]);

  const kartu = [
    { label: "Menunggu konfirmasi", nilai: menunggu, href: "/admin/permintaan?status=menunggu", sorot: true },
    { label: "Dijadwalkan", nilai: dijadwalkan, href: "/admin/permintaan?status=dijadwalkan" },
    { label: "Dalam pengerjaan", nilai: dikerjakan, href: "/admin/permintaan?status=dikerjakan" },
    {
      label: "Selesai bulan ini",
      nilai: selesaiBulanIni,
      href: "/admin/permintaan?status=selesai",
      catatan: "Masuk bulan ini",
    },
    { label: "Jumlah layanan", nilai: jumlahLayanan, href: "/admin" },
  ];
  const adaAngkaGagal = kartu.some((k) => k.nilai === null);

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-utama">Ringkasan</h1>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Tombol href="/admin/permintaan/baru">Catat permintaan</Tombol>
          <Tombol href="/admin/produk/baru" varian="garis">
            Tambah layanan
          </Tombol>
        </div>
      </div>

      {adaAngkaGagal && (
        <KeadaanKosong
          varian="gagal"
          ikon="peringatan"
          ukuran="kecil"
          judul="Sebagian angka gagal dimuat"
          pesan={"Angka yang gagal ditandai “–”."}
          aksi={<TombolMuatUlang />}
        />
      )}

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {kartu.map((k) => (
          <li key={k.label} className="grid">
            <Link
              href={k.href}
              className={`group flex flex-col gap-1 rounded-[18px] border p-4 shadow-[0_12px_30px_-20px_rgb(11_46_89/0.35)] transition-[border-color,box-shadow] duration-200 hover:shadow-md ${
                k.sorot && k.nilai > 0
                  ? "border-utama bg-utama text-white"
                  : "border-garis bg-latar text-teks hover:border-utama/40"
              }`}
            >
              <span className={`text-sm font-semibold ${k.sorot && k.nilai > 0 ? "text-white/85" : "text-teks-lembut"}`}>
                {k.label}
              </span>
              <span className="text-3xl font-extrabold tracking-tight">
                {k.nilai === null ? (
                  <>
                    <span aria-hidden="true">–</span>
                    <span className="sr-only">gagal dimuat</span>
                  </>
                ) : (
                  k.nilai
                )}
              </span>
              <span
                className={`mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold ${
                  k.sorot && k.nilai > 0 ? "text-aksen-lembut" : "text-utama"
                }`}
              >
                {k.catatan ? `${k.catatan} · ` : ""}Lihat
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Kunci publik VAPID dibaca di server lalu dikirim sebagai prop. */}
      <TombolNotifikasi kunciPublik={process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? ""} />

      <section
        aria-labelledby="judul-terbaru"
        className="rounded-[20px] border border-garis bg-latar shadow-[0_24px_60px_-30px_rgb(11_46_89/0.3)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-garis px-5 py-4">
          <h2 id="judul-terbaru" className="font-extrabold text-teks">
            Permintaan terbaru yang menunggu
          </h2>
          <Link
            href="/admin/permintaan?status=menunggu"
            className="text-sm font-semibold text-utama underline-offset-4 hover:underline"
          >
            Lihat semua
          </Link>
        </div>

        {terbaru.gagal ? (
          <div className="p-4">
            <KeadaanKosong
              varian="gagal"
              ikon="peringatan"
              ukuran="kecil"
              judul="Permintaan terbaru gagal dimuat"
              aksi={<TombolMuatUlang />}
            />
          </div>
        ) : terbaru.daftar.length === 0 ? (
          <div className="p-4">
            <KeadaanKosong
              ikon="daftar"
              ukuran="kecil"
              judul="Semua permintaan sudah ditangani"
              pesan="Tidak ada permintaan yang menunggu."
            />
          </div>
        ) : (
          <ul className="divide-y divide-garis">
            {terbaru.daftar.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/admin/permintaan/${p.id}`}
                  className="flex flex-col gap-0.5 px-5 py-3.5 transition-colors duration-200 hover:bg-permukaan/60 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="text-xs text-teks-lembut sm:w-52 sm:shrink-0 sm:text-sm">
                    <span className="font-mono font-semibold text-teks">{p.kode}</span> ·{" "}
                    {formatTanggal(p.created_at)}
                  </span>
                  <span className="font-bold text-teks sm:w-48 sm:shrink-0 sm:truncate">{p.nama}</span>
                  <span className="min-w-0 flex-1 text-sm text-teks">
                    {p.produk?.nama ?? "Layanan dihapus"}
                  </span>
                  <span className="text-sm text-teks-lembut">{LABEL_METODE[p.metode] ?? p.metode}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
