import NavAdmin from "@/components/NavAdmin";
import FormPermintaan from "@/components/FormPermintaan";
import { requireAdmin } from "@/lib/supabase/admin";
import { tambahPermintaanManual } from "@/app/admin/permintaan/actions";
import { LABEL_SUMBER, SUMBER_MANUAL } from "@/lib/permintaan";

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
        <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
          Daftar layanan gagal dimuat. Coba muat ulang halaman.
        </p>
      ) : daftarLayanan.length === 0 ? (
        <p className="rounded-2xl bg-permukaan px-4 py-6 text-teks">
          Belum ada layanan. Tambahkan layanan dulu sebelum mencatat permintaan.
        </p>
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
