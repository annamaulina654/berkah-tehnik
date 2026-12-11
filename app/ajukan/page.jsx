import FormPermintaan from "@/components/FormPermintaan";
import { buatSupabaseServer } from "@/lib/supabase/server";
import Wadah from "@/components/Wadah";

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
    <Wadah className="py-8 md:py-12">
      <div className="max-w-2xl rounded-[20px] border border-garis bg-latar p-5 shadow-sm sm:p-8">
        <div className="mb-6 border-b border-garis pb-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-utama">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aksen" />
            Formulir servis
          </p>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-utama sm:text-3xl">
            Ajukan permintaan servis
          </h1>
          <p className="mt-2 max-w-prose text-teks-lembut">
            Isi data berikut. Pemilik akan menghubungi lewat WhatsApp untuk cek keluhan dan jadwal.
            Kolom bertanda * wajib diisi.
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
    </Wadah>
  );
}
