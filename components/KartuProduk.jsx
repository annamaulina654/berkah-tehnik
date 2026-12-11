import Link from "next/link";
import LabelHarga from "@/components/LabelHarga";

// Kartu layanan horizontal: gambar 76px, pill kategori, nama, label harga, dan panah.
// Gerak hover hanya di perangkat yang mendukung hover dan jika reduced motion tidak aktif.
export default function KartuProduk({ produk }) {
  return (
    <Link
      href={`/produk/${produk.id}`}
      className="group flex items-center gap-4 rounded-[20px] border border-garis bg-latar p-4 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-aksen/40 hover:shadow-[0_20px_40px_-20px_rgb(11_46_89/0.35)] motion-safe:hover:-translate-y-1"
    >
      <img
        src={produk.foto_url}
        alt=""
        className="h-[76px] w-[76px] shrink-0 rounded-2xl bg-permukaan object-cover transition-transform duration-200 ease-out motion-safe:group-hover:scale-105"
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <span className="rounded-full bg-aksen-lembut px-2.5 py-0.5 text-[11.5px] font-bold text-harga">
          {produk.kategori}
        </span>
        <h3 className="text-base font-extrabold leading-snug tracking-tight text-teks group-hover:text-utama">
          {produk.nama}
        </h3>
        <LabelHarga harga={produk.harga} />
      </div>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-permukaan text-utama transition-colors duration-200 group-hover:bg-utama group-hover:text-white"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="m8 5 5 5-5 5" />
        </svg>
      </span>
    </Link>
  );
}
