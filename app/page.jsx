import KartuProduk from "@/components/KartuProduk";
import Tombol from "@/components/Tombol";
import { buatSupabaseServer } from "@/lib/supabase/server";
import { toko } from "@/lib/toko";

// Selalu ambil data terbaru dari database setiap kali halaman dibuka.
export const dynamic = "force-dynamic";

async function ambilDaftarLayanan() {
  try {
    const supabase = buatSupabaseServer();
    const { data, error } = await supabase
      .from("produk")
      .select("id, nama, harga, foto_url, kategori")
      .order("id", { ascending: true });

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

export default async function HalamanKatalog() {
  const { daftar: daftarLayanan, gagal } = await ambilDaftarLayanan();

  return (
    <>
      <section className="py-10 sm:py-14">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {toko.nama}
        </h1>
        <p className="mt-3 max-w-xl text-lg text-teks-lembut">{toko.tagline}</p>
        <p className="mt-4 text-sm text-teks-lembut">{toko.jamBuka}</p>
        <Tombol href="/ajukan" className="mt-6">
          Ajukan servis
        </Tombol>
      </section>

      <section aria-labelledby="judul-produk" className="flex flex-col gap-5">
        <h2 id="judul-produk" className="text-xl font-bold">
          Layanan kami
        </h2>
        {gagal ? (
          <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
            Layanan gagal dimuat. Coba muat ulang halaman.
          </p>
        ) : daftarLayanan.length === 0 ? (
          <p className="rounded-2xl bg-permukaan px-4 py-6 text-teks">Belum ada layanan</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {daftarLayanan.map((produk) => (
              <KartuProduk key={produk.id} produk={produk} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
