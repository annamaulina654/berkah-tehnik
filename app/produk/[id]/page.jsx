import Link from "next/link";
import { notFound } from "next/navigation";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import LabelHarga from "@/components/LabelHarga";
import Tombol from "@/components/Tombol";
import { buatSupabaseServer } from "@/lib/supabase/server";

async function ambilLayanan(id) {
  try {
    const supabase = buatSupabaseServer();
    const { data, error } = await supabase
      .from("produk")
      .select("id, nama, harga, deskripsi, foto_url, kategori")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("Gagal memuat layanan:", error.message);
      return { layanan: null, gagal: true };
    }
    return { layanan: data, gagal: false };
  } catch (err) {
    console.error("Gagal memuat layanan:", err.message);
    return { layanan: null, gagal: true };
  }
}

export default async function HalamanDetailProduk({ params }) {
  const { id } = await params;

  // id di tabel berupa bilangan bulat positif; selain itu pasti tidak ada.
  if (!/^[1-9]\d{0,17}$/.test(id)) {
    notFound();
  }

  const { layanan: produk, gagal } = await ambilLayanan(id);

  if (gagal) {
    return (
      <section className="flex flex-col gap-4 py-8 md:py-12">
        <TautanKembali />
        <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
          Layanan gagal dimuat. Coba muat ulang halaman.
        </p>
      </section>
    );
  }

  if (!produk) {
    notFound();
  }

  return (
    <article className="grid gap-8 py-8 md:grid-cols-2 md:py-12">
      <img
        src={produk.foto_url}
        alt={produk.nama}
        className="aspect-square w-full rounded-2xl border border-garis bg-permukaan object-cover"
      />
      <div className="flex flex-col gap-4">
        <TautanKembali />
        <p className="text-sm text-teks-lembut">{produk.kategori}</p>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight">{produk.nama}</h1>
        <LabelHarga harga={produk.harga} ukuran="besar" />
        <p className="max-w-prose leading-relaxed text-teks-lembut">{produk.deskripsi}</p>
        <ul className="flex max-w-prose list-disc flex-col gap-1 pl-5 text-sm text-teks">
          <li>Garansi sesuai jenis kerusakan</li>
          <li>
            Metode: teknisi datang ke lokasi, barang dibawa ke tempat servis, atau konsultasi dulu
            sesuai kesepakatan
          </li>
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <TombolWhatsApp produk={produk} />
          <Tombol href={`/ajukan?layanan=${produk.id}`}>
            Ajukan servis
          </Tombol>
        </div>
      </div>
    </article>
  );
}

function TautanKembali() {
  return (
    <Link href="/" className="self-start text-sm text-teks-lembut underline underline-offset-4 hover:text-utama">
      Kembali ke daftar layanan
    </Link>
  );
}
