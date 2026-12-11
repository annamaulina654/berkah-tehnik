import { notFound } from "next/navigation";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import LabelHarga from "@/components/LabelHarga";
import Tombol from "@/components/Tombol";
import { buatSupabaseServer } from "@/lib/supabase/server";
import Wadah from "@/components/Wadah";
import PitaJudul from "@/components/PitaJudul";
import KeadaanKosong from "@/components/KeadaanKosong";
import TombolMuatUlang from "@/components/TombolMuatUlang";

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
      <div className="bg-permukaan pb-16">
        <PitaJudul jejak={jejakDasar} judul="Detail layanan" />
        <Wadah className="relative -mt-12">
          <KeadaanKosong
            varian="gagal"
            ikon="peringatan"
            judul="Layanan gagal dimuat"
            pesan="Periksa koneksi internet, lalu muat ulang halaman."
            aksi={<TombolMuatUlang />}
          />
        </Wadah>
      </div>
    );
  }

  if (!produk) {
    notFound();
  }

  return (
    <article className="bg-permukaan pb-16">
      <PitaJudul jejak={[...jejakDasar, { label: produk.nama }]} judul={produk.nama}>
        <p className="mt-4 inline-flex rounded-full border border-aksen/40 bg-aksen/15 px-3.5 py-1 text-[13px] font-bold text-aksen-lembut">
          {produk.kategori}
        </p>
      </PitaJudul>

      <Wadah className="relative -mt-12 grid gap-6 md:grid-cols-2 md:items-start lg:gap-8">
        <div className={`${kelasKartu} p-3`}>
          <img
            src={produk.foto_url}
            alt={produk.nama}
            className="aspect-square w-full rounded-2xl bg-permukaan object-cover"
          />
        </div>

        {/* Kolom info. Di HP, bar tombol menempel di bawah layar selama kolom ini terlihat. */}
        <div className="flex flex-col">
          <div className={`${kelasKartu} flex flex-col gap-5 p-5 sm:p-7`}>
            <LabelHarga harga={produk.harga} ukuran="besar" />
            <p className="max-w-prose leading-relaxed text-teks">{produk.deskripsi}</p>

            <ul className="flex flex-col gap-3">
              {infoLayanan.map((info) => (
                <li key={info.judul} className="flex gap-3.5 rounded-2xl border border-garis bg-permukaan p-4">
                  <span
                    aria-hidden="true"
                    className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-aksen-lembut text-utama"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      {info.ikon}
                    </svg>
                  </span>
                  <div className="text-sm">
                    <p className="font-bold text-teks">{info.judul}</p>
                    <p className="mt-0.5 leading-relaxed text-teks-lembut">{info.teks}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="hidden flex-wrap gap-3 md:flex">
              <TombolWhatsApp produk={produk} />
              <Tombol href={`/ajukan?layanan=${produk.id}`} ukuran="besar">
                Ajukan servis
              </Tombol>
            </div>
          </div>

          <div className="sticky bottom-0 z-30 -mx-[18px] mt-4 flex flex-col gap-2 border-t border-garis bg-latar/95 px-[18px] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgb(0_0_0/0.06)] supports-[backdrop-filter]:bg-latar/85 supports-[backdrop-filter]:backdrop-blur-md sm:-mx-6 sm:flex-row sm:px-6 md:hidden">
            <TombolWhatsApp produk={produk} />
            <Tombol href={`/ajukan?layanan=${produk.id}`} ukuran="besar">
              Ajukan servis
            </Tombol>
          </div>
        </div>
      </Wadah>
    </article>
  );
}

const jejakDasar = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/#layanan" },
];

const kelasKartu = "rounded-[20px] border border-garis bg-latar shadow-[0_24px_60px_-24px_rgb(11_46_89/0.25)]";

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
