import NavAdmin from "@/components/NavAdmin";
import FormProduk from "@/components/FormProduk";
import { tambahLayanan } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/supabase/admin";

// US-08: tambah layanan.
export default async function HalamanTambahLayanan() {
  await requireAdmin();

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <h1 className="text-2xl font-extrabold">Tambah layanan</h1>
      <FormProduk aksi={tambahLayanan} labelTombol="Simpan layanan" />
    </div>
  );
}
