import NavAdmin from "@/components/NavAdmin";
import FormPermintaan from "@/components/FormPermintaan";
import { requireAdmin } from "@/lib/supabase/admin";
import { tambahPermintaanManual } from "@/app/admin/permintaan/actions";
import { LABEL_SUMBER, SUMBER_MANUAL } from "@/lib/permintaan";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";
import Tombol from "@/components/Tombol";

const PILIHAN_SUMBER = Object.fromEntries(SUMBER_MANUAL.map((kode) => [kode, LABEL_SUMBER[kode]]));

export default async function HalamanCatatPermintaan() {
  const { supabase } = await requireAdmin();

  const { data, error } = await supabase
    .from("produk")
    .select("id, nama")
    .order("id", { ascending: true });
  if (error) console.error("Gagal memuat layanan:", error.message);
  const daftarLayanan = data ?? [];

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div>
        <h1 className="text-2xl font-extrabold">Catat permintaan</h1>
        <p className="mt-1 text-sm text-teks-lembut">
          Untuk permintaan dari WhatsApp, telepon, atau pelanggan yang datang langsung. Kolom
          bertanda * wajib diisi.
        </p>
      </div>
      {error ? (
        <KeadaanKosong
          varian="gagal"
          ikon="peringatan"
          judul="Daftar layanan gagal dimuat"
          pesan="Periksa koneksi internet, lalu muat ulang halaman."
          aksi={<TombolMuatUlang />}
        />
      ) : daftarLayanan.length === 0 ? (
        <KeadaanKosong
          ikon="alat"
          judul="Belum ada layanan"
          pesan="Tambahkan layanan dulu sebelum mencatat permintaan."
          aksi={<Tombol href="/admin/produk/baru">Tambah layanan</Tombol>}
        />
      ) : (
        <FormPermintaan
          daftarLayanan={daftarLayanan}
          aksi={tambahPermintaanManual}
          pilihanSumber={PILIHAN_SUMBER}
          labelTombol="Simpan permintaan"
        />
      )}
    </div>
  );
}
