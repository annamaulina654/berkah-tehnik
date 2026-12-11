import NavAdmin from "@/components/NavAdmin";
import TabelProduk from "@/components/TabelProduk";
import Tombol from "@/components/Tombol";
import { requireAdmin } from "@/lib/supabase/admin";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";

async function ambilDaftarLayanan(supabase) {
  try {
    const { data, error } = await supabase
      .from("produk")
      .select("id, nama, harga, foto_url, kategori")
      .order("nama", { ascending: true });

    if (error) {
      console.error("Gagal memuat layanan admin:", error.message);
      return { daftar: [], gagal: true };
    }
    return { daftar: data ?? [], gagal: false };
  } catch (err) {
    console.error("Gagal memuat layanan admin:", err.message);
    return { daftar: [], gagal: true };
  }
}

export default async function HalamanAdmin() {
  // Koneksi sesi admin (bukan secret key), jadi RLS tetap berlaku.
  const { supabase } = await requireAdmin();
  const { daftar: daftarLayanan, gagal } = await ambilDaftarLayanan(supabase);

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Layanan</h1>
        {/* US-08 (bonus): tambah layanan */}
        <Tombol href="/admin/produk/baru">Tambah layanan</Tombol>
      </div>
      {gagal ? (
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
          pesan="Tambahkan layanan pertama supaya tampil di katalog."
          aksi={<Tombol href="/admin/produk/baru">Tambah layanan</Tombol>}
        />
      ) : (
        <TabelProduk daftarProduk={daftarLayanan} />
      )}
    </div>
  );
}
