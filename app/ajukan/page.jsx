import FormPermintaan from "@/components/FormPermintaan";
import { buatSupabaseServer } from "@/lib/supabase/server";
import Wadah from "@/components/Wadah";
import PitaJudul from "@/components/PitaJudul";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";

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
    <div className="bg-permukaan pb-16">
      <PitaJudul
        jejak={[{ label: "Beranda", href: "/" }, { label: "Ajukan servis" }]}
        judul="Ajukan permintaan servis"
      >
        <p className="mt-3 max-w-xl text-white/80">
          Isi data berikut. Pemilik akan menghubungi lewat WhatsApp untuk cek keluhan dan jadwal.
        </p>
      </PitaJudul>

      <Wadah className="relative -mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-8">
        <div className="rounded-[20px] border border-garis bg-latar p-5 shadow-[0_24px_60px_-24px_rgb(11_46_89/0.25)] sm:p-8">
          <p className="mb-6 text-sm text-teks-lembut">Kolom bertanda * wajib diisi.</p>
          {gagal ? (
            <KeadaanKosong
              varian="gagal"
              ikon="peringatan"
              judul="Formulir gagal dimuat"
              pesan="Coba muat ulang halaman atau hubungi kami lewat WhatsApp."
              aksi={<TombolMuatUlang />}
            />
          ) : daftarLayanan.length === 0 ? (
            <KeadaanKosong ikon="alat" judul="Belum ada layanan" />
          ) : (
            <FormPermintaan
              daftarLayanan={daftarLayanan}
              layananTerpilih={layananTerpilih}
              ukuranTombol="besar"
            />
          )}
        </div>

        {/* Di desktop di samping form; di HP tampil di bawah form. */}
        <aside
          aria-labelledby="judul-setelah"
          className="relative overflow-hidden rounded-3xl bg-utama p-6 text-white sm:p-7 lg:sticky lg:top-24"
        >
          <h2 id="judul-setelah" className="text-lg font-extrabold">
            Apa yang terjadi setelah ini?
          </h2>
          <ol className="mt-4">
            {langkahSetelah.map((langkah, i) => (
              <li key={langkah.judul} className="flex gap-3.5 border-t border-white/10 py-3.5">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-aksen text-sm font-extrabold"
                >
                  {i + 1}
                </span>
                <div className="text-sm text-white/80">
                  <p className="font-bold text-white">
                    <span className="sr-only">Langkah {i + 1}: </span>
                    {langkah.judul}
                  </p>
                  {langkah.teks}
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </Wadah>
    </div>
  );
}

// Sama dengan bagian "Cara kerja" di beranda.
const langkahSetelah = [
  {
    judul: "Ajukan atau chat",
    teks: "Isi formulir Ajukan servis atau kirim pesan WhatsApp berisi keluhan barang.",
  },
  {
    judul: "Pemilik menghubungi",
    teks: "Keluhan dicek, lalu jadwal dan cara pelayanan disepakati bersama.",
  },
  {
    judul: "Barang diperbaiki",
    teks: "Teknisi datang ke lokasi, atau barang diperbaiki di tempat servis.",
  },
];
