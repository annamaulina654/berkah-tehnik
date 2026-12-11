// Laporan permintaan servis: periode (WIB), pengambilan data, ringkasan, dan CSV.
// Dipakai halaman /admin/laporan dan Route Handler /admin/laporan/unduh.
// Semua query memakai klien sesi admin dari requireAdmin() (RLS berlaku), bukan secret key.
import { LABEL_METODE, LABEL_SUMBER, LABEL_STATUS, METODE, STATUS } from "@/lib/permintaan";

const SELISIH_WIB = 7 * 60 * 60 * 1000; // Asia/Jakarta = UTC+7, tanpa jam musim panas
const POLA_PERIODE = /^(\d{4})-(0[1-9]|1[0-2])$/;

// Tahun dan bulan (1-12) saat ini menurut WIB.
function bulanIniWIB(sekarang = new Date()) {
  const wib = new Date(sekarang.getTime() + SELISIH_WIB);
  return { tahun: wib.getUTCFullYear(), bulan: wib.getUTCMonth() + 1 };
}

function kunciBulan(tahun, bulan) {
  return `${tahun}-${String(bulan).padStart(2, "0")}`;
}

function labelBulan(tahun, bulan) {
  return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(tahun, bulan - 1, 1))
  );
}

// "YYYY-MM" atau "semua". Nilai lain dianggap bulan berjalan.
// Hasil: { kunci, label, awal, akhir } dengan awal/akhir ISO UTC (null untuk "semua").
export function bacaPeriode(mentah) {
  const nilai = Array.isArray(mentah) ? mentah[0] : mentah;
  if (nilai === "semua") return { kunci: "semua", label: "Semua periode", awal: null, akhir: null };

  let { tahun, bulan } = bulanIniWIB();
  const cocok = POLA_PERIODE.exec(String(nilai ?? ""));
  if (cocok && Number(cocok[1]) >= 2000 && Number(cocok[1]) <= 2100) {
    tahun = Number(cocok[1]);
    bulan = Number(cocok[2]);
  }
  return {
    kunci: kunciBulan(tahun, bulan),
    label: labelBulan(tahun, bulan),
    awal: new Date(Date.UTC(tahun, bulan - 1, 1) - SELISIH_WIB).toISOString(),
    akhir: new Date(Date.UTC(tahun, bulan, 1) - SELISIH_WIB).toISOString(),
  };
}

// Pilihan periode: 12 bulan terakhir (WIB) + "semua". Periode terpilih selalu ikut.
export function pilihanPeriode(terpilih) {
  let { tahun, bulan } = bulanIniWIB();
  const daftar = [];
  for (let i = 0; i < 12; i++) {
    daftar.push({ kunci: kunciBulan(tahun, bulan), label: labelBulan(tahun, bulan) });
    bulan -= 1;
    if (bulan === 0) {
      bulan = 12;
      tahun -= 1;
    }
  }
  if (terpilih.kunci !== "semua" && !daftar.some((p) => p.kunci === terpilih.kunci)) {
    daftar.push({ kunci: terpilih.kunci, label: terpilih.label });
  }
  daftar.push({ kunci: "semua", label: "Semua periode" });
  return daftar;
}

const KOLOM_DATA =
  "id, kode, created_at, nama, telepon, jenis_barang, merek, keluhan, metode, alamat, sumber, status, catatan_admin, produk(nama)";
const UKURAN_HALAMAN = 1000; // batas baris per permintaan bawaan Supabase

// Semua permintaan pada periode, urut terbaru. Diambil per 1000 baris.
export async function ambilPermintaanPeriode(supabase, periode) {
  const hasil = [];
  for (let dari = 0; ; dari += UKURAN_HALAMAN) {
    let query = supabase
      .from("permintaan_servis")
      .select(KOLOM_DATA)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(dari, dari + UKURAN_HALAMAN - 1);
    if (periode.awal) query = query.gte("created_at", periode.awal).lt("created_at", periode.akhir);

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    hasil.push(...(data ?? []));
    if (!data || data.length < UKURAN_HALAMAN) return hasil;
  }
}

export function namaLayanan(p) {
  return p.produk?.nama ?? "(layanan sudah dihapus)";
}

function hitungPer(daftar, ambilKunci) {
  const jumlah = new Map();
  daftar.forEach((p) => {
    const k = ambilKunci(p);
    jumlah.set(k, (jumlah.get(k) ?? 0) + 1);
  });
  return jumlah;
}

// Ringkasan untuk kartu dan tabel kecil.
export function ringkasLaporan(daftar) {
  const perStatus = hitungPer(daftar, (p) => p.status);
  const perMetode = hitungPer(daftar, (p) => p.metode);
  const perSumber = hitungPer(daftar, (p) => p.sumber);
  const perLayanan = hitungPer(daftar, namaLayanan);
  return {
    total: daftar.length,
    status: STATUS.map((s) => ({ label: LABEL_STATUS[s], jumlah: perStatus.get(s) ?? 0 })),
    metode: METODE.map((m) => ({ label: LABEL_METODE[m], jumlah: perMetode.get(m) ?? 0 })),
    sumber: Object.keys(LABEL_SUMBER).map((s) => ({ label: LABEL_SUMBER[s], jumlah: perSumber.get(s) ?? 0 })),
    layanan: [...perLayanan.entries()]
      .map(([label, jumlah]) => ({ label, jumlah }))
      .sort((a, b) => b.jumlah - a.jumlah || a.label.localeCompare(b.label, "id")),
  };
}

// dd/mm/yyyy HH:mm dalam WIB.
export function formatTanggalLaporan(iso) {
  const wib = new Date(new Date(iso).getTime() + SELISIH_WIB);
  const dua = (n) => String(n).padStart(2, "0");
  return `${dua(wib.getUTCDate())}/${dua(wib.getUTCMonth() + 1)}/${wib.getUTCFullYear()} ${dua(
    wib.getUTCHours()
  )}:${dua(wib.getUTCMinutes())}`;
}

// ---------- CSV ----------

// Satu sel CSV: cegah formula injection, ganti baris baru dengan spasi, kutip, gandakan kutip.
export function selCsv(nilai) {
  let teks = nilai === null || nilai === undefined ? "" : String(nilai);
  // Diperiksa pada teks asli (sebelum baris baru diganti) dan setelah spasi di awal dibuang.
  if (/^[=+\-@\t\r]/.test(teks) || /^[=+\-@]/.test(teks.trimStart())) teks = "'" + teks;
  teks = teks.replace(/\r\n|\r|\n/g, " ");
  return `"${teks.replace(/"/g, '""')}"`;
}

const KOLOM_CSV = [
  ["Nomor", (p) => p.kode],
  ["Tanggal", (p) => formatTanggalLaporan(p.created_at)],
  ["Nama", (p) => p.nama],
  ["WhatsApp", (p) => p.telepon],
  ["Layanan", namaLayanan],
  ["Jenis barang", (p) => p.jenis_barang],
  ["Merek", (p) => p.merek],
  ["Keluhan", (p) => p.keluhan],
  ["Metode", (p) => LABEL_METODE[p.metode] ?? p.metode],
  ["Alamat", (p) => p.alamat],
  ["Sumber", (p) => LABEL_SUMBER[p.sumber] ?? p.sumber],
  ["Status", (p) => LABEL_STATUS[p.status] ?? p.status],
  ["Catatan admin", (p) => p.catatan_admin],
];

// CSV dengan pemisah ; (Excel berbahasa Indonesia), diawali BOM UTF-8, baris CRLF.
export function buatCsv(daftar) {
  const baris = [KOLOM_CSV.map(([judul]) => selCsv(judul)).join(";")];
  daftar.forEach((p) => baris.push(KOLOM_CSV.map(([, ambil]) => selCsv(ambil(p))).join(";")));
  return "\uFEFF" + baris.join("\r\n") + "\r\n";
}
