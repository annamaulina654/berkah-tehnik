import FormPermintaan from "@/components/FormPermintaan";
import { buatSupabaseServer } from "@/lib/supabase/server";

export const metadata = { title: "Ajukan Permintaan Servis" };

async function ambilDaftarLayanan() {
  try {
    const { data, error } = await buatSupabaseServer()
      .from("produk")
      .select("id, nama")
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

export default async function HalamanAjukan({ searchParams }) {
  const { layanan } = await searchParams;
  const { daftar: daftarLayanan, gagal } = await ambilDaftarLayanan();

  // Pilih otomatis hanya jika ?layanan=<id> ada di daftar.
  const layananTerpilih = daftarLayanan.some((l) => String(l.id) === layanan) ? layanan : undefined;

  return (
    <div className="flex flex-col gap-6 py-8 md:py-12">
      <div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight">Ajukan Permintaan Servis</h1>
        <p className="mt-2 max-w-prose text-teks-lembut">
          Isi data berikut. Kolom bertanda * wajib diisi.
        </p>
      </div>
      {gagal ? (
        <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
          Formulir gagal dimuat. Coba muat ulang halaman atau hubungi kami lewat WhatsApp.
        </p>
      ) : daftarLayanan.length === 0 ? (
        <p className="rounded-2xl bg-permukaan px-4 py-6 text-teks">Belum ada layanan</p>
      ) : (
        <FormPermintaan daftarLayanan={daftarLayanan} layananTerpilih={layananTerpilih} />
      )}
    </div>
  );
}
