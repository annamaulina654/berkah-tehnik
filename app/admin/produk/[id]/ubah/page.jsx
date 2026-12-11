import { headers } from "next/headers";
import { notFound } from "next/navigation";
import TeksPromo from "@/components/TeksPromo";
import { buatTeksPromo, alamatSitusDariHeader } from "@/lib/promo";
import NavAdmin from "@/components/NavAdmin";
import FormProduk from "@/components/FormProduk";
import FormFotoLayanan from "@/components/FormFotoLayanan";
import { ubahLayanan } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/supabase/admin";
import { idValid } from "@/lib/permintaan";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";

// US-09: ubah layanan. Data lama diambil memakai koneksi sesi admin.
export default async function HalamanUbahLayanan({ params }) {
  const { supabase } = await requireAdmin();

  const { id } = await params;
  if (!idValid(id)) notFound();

  const { data: layanan, error } = await supabase
    .from("produk")
    .select("id, nama, harga, deskripsi, foto_url, kategori")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Gagal memuat layanan:", error.message);
    return (
      <div className="flex flex-col gap-6 py-8">
        <NavAdmin />
        <h1 className="text-2xl font-extrabold">Ubah layanan</h1>
        <KeadaanKosong
          varian="gagal"
          ikon="peringatan"
          judul="Data layanan gagal dimuat"
          pesan="Periksa koneksi internet, lalu muat ulang halaman."
          aksi={<TombolMuatUlang />}
        />
      </div>
    );
  }
  if (!layanan) notFound();

  // Teks promo hanya dibuat dari deskripsi yang sudah tersimpan.
  const teksPromo = layanan.deskripsi?.trim()
    ? buatTeksPromo(layanan, alamatSitusDariHeader(await headers()))
    : "";

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <h1 className="text-2xl font-extrabold">Ubah layanan</h1>
      {/* key = foto_url: setelah foto baru diunggah, form data dimuat ulang dengan foto itu terpilih. */}
      <FormProduk
        key={layanan.foto_url ?? "tanpa-foto"}
        layanan={layanan}
        aksi={ubahLayanan}
        labelTombol="Simpan perubahan"
      />
      <div className="border-t border-garis pt-6">
        <FormFotoLayanan layanan={layanan} />
      </div>
      {/* key = teks: setelah deskripsi disimpan, kotak promo diisi ulang dari data terbaru. */}
      <div className="border-t border-garis pt-6">
        <TeksPromo key={teksPromo} teksAwal={teksPromo} />
      </div>
    </div>
  );
}
