import KartuProduk from "@/components/KartuProduk";
import Tombol from "@/components/Tombol";
import TombolWhatsApp from "@/components/TombolWhatsApp";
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
        <FilterLayanan kategori={kategori} q={q} />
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
            {daftarLayanan.map((produk) => (
              <KartuProduk key={produk.id} produk={produk} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
