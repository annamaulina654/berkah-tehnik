import NavAdmin from "@/components/NavAdmin";
import Tombol from "@/components/Tombol";
import DaftarPermintaan from "@/components/DaftarPermintaan";
import { requireAdmin } from "@/lib/supabase/admin";
import { STATUS } from "@/lib/permintaan";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";

const BATAS_DATA = 500;

// Nilai query URL bisa berupa array (?q=a&q=b); ambil yang pertama.
function ambilParam(nilai) {
  return (Array.isArray(nilai) ? nilai[0] : nilai) ?? "";
}

export default async function HalamanDaftarPermintaan({ searchParams }) {
  // Cek login dulu; data diambil dengan sesi admin (RLS berlaku), bukan secret key.
  const { supabase } = await requireAdmin();

  // ?status= dan ?q= hanya nilai awal filter di browser.
  const params = await searchParams;
  const statusMentah = ambilParam(params.status);
  const statusAwal = STATUS.includes(statusMentah) ? statusMentah : "";
  const qAwal = ambilParam(params.q).trim().slice(0, 50);

  // Tanpa filter status: semua (maks. 500 terbaru), lalu disaring di browser.
  const { data, error } = await supabase
    .from("permintaan_servis")
    .select("id, kode, created_at, nama, telepon, metode, sumber, status, produk(nama)")
    .order("created_at", { ascending: false })
    .limit(BATAS_DATA);
  if (error) console.error("Gagal memuat permintaan:", error.message);

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Permintaan servis</h1>
        <Tombol href="/admin/permintaan/baru">Catat permintaan</Tombol>
      </div>

      {error ? (
        <KeadaanKosong
          varian="gagal"
          ikon="peringatan"
          judul="Permintaan gagal dimuat"
          pesan="Periksa koneksi internet, lalu muat ulang halaman."
          aksi={<TombolMuatUlang />}
        />
      ) : (
        <>
          <DaftarPermintaan daftar={data ?? []} statusAwal={statusAwal} qAwal={qAwal} />
          {data?.length === BATAS_DATA && (
            <p className="text-xs text-teks-lembut">
              Menampilkan {BATAS_DATA} permintaan terbaru. Permintaan yang lebih lama tidak ikut disaring.
            </p>
          )}
        </>
      )}
    </div>
  );
}
