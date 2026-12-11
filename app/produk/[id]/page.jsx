import Link from "next/link";
import { notFound } from "next/navigation";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import LabelHarga from "@/components/LabelHarga";
import Tombol from "@/components/Tombol";
import { buatSupabaseServer } from "@/lib/supabase/server";
import Wadah from "@/components/Wadah";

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
      <Wadah as="section" className="flex flex-col gap-4 py-8 md:py-12">
        <TautanKembali />
        <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
          Layanan gagal dimuat. Coba muat ulang halaman.
        </p>
      </Wadah>
    );
  }

  if (!produk) {
    notFound();
  }

  return (
    <Wadah as="article" className="flex flex-col gap-6 py-8 md:py-12">
      <TautanKembali />
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <img
          src={produk.foto_url}
          alt={produk.nama}
          className="aspect-square w-full rounded-[20px] border border-garis bg-permukaan object-cover shadow-sm"
        />
        <div className="flex flex-col gap-4">
          <p className="self-start rounded-full bg-aksen-lembut px-3 py-1 text-xs font-semibold text-utama">
            {produk.kategori}
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-utama sm:text-4xl">
            {produk.nama}
          </h1>
          <LabelHarga harga={produk.harga} ukuran="besar" />
          <p className="max-w-prose leading-relaxed text-teks">{produk.deskripsi}</p>

          <ul className="flex flex-col gap-3">
            {infoLayanan.map((info) => (
              <li
                key={info.judul}
                className="flex gap-3 rounded-2xl border border-aksen-lembut bg-aksen-lembut/50 p-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-latar text-utama shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    {info.ikon}
                  </svg>
                </span>
                <div className="text-sm">
                  <p className="font-bold text-utama">{info.judul}</p>
                  <p className="mt-0.5 leading-relaxed text-teks">{info.teks}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Di HP tombol aksi menempel di bawah layar selama kolom info terlihat. */}
          <div className="sticky bottom-0 z-30 -mx-[18px] mt-2 flex flex-col gap-2 border-t border-garis bg-latar/95 px-[18px] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgb(0_0_0/0.06)] supports-[backdrop-filter]:bg-latar/85 supports-[backdrop-filter]:backdrop-blur-md sm:-mx-6 sm:flex-row sm:flex-wrap sm:px-6 md:static md:mx-0 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
            <TombolWhatsApp produk={produk} />
            <Tombol href={`/ajukan?layanan=${produk.id}`} className="px-5 text-base">
              Ajukan servis
            </Tombol>
          </div>
        </div>
      </div>
    </Wadah>
  );
}

const infoLayanan = [
  {
    judul: "Garansi",
    teks: "Garansi sesuai jenis kerusakan.",
    ikon: <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Zm-3.5 9 2.5 2.5 4.5-4.5" />,
  },
  {
    judul: "Metode pelayanan",
    teks: "Teknisi datang ke lokasi, barang dibawa ke tempat servis, atau konsultasi dulu sesuai kesepakatan.",
    ikon: (
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    ),
  },
];

function TautanKembali() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-1 self-start text-sm text-teks-lembut underline-offset-4 hover:text-utama hover:underline">
      <span aria-hidden="true">←</span> Kembali ke daftar layanan
    </Link>
  );
}
