import Link from "next/link";
import LabelHarga from "@/components/LabelHarga";

// Kartu layanan di katalog. Efek gerak hanya saat hover (perangkat yang mendukung hover)
// dan hanya jika pengguna tidak memilih reduced motion (motion-safe).
export default function KartuProduk({ produk }) {
  return (
    <Link
      href={`/produk/${produk.id}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-garis bg-latar shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-utama/30 hover:shadow-md motion-safe:hover:-translate-y-1"
    >
      <div className="overflow-hidden bg-permukaan">
        <img
          src={produk.foto_url}
          alt={produk.nama}
          className="aspect-square w-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="self-start rounded-full bg-aksen-lembut px-2.5 py-0.5 text-xs font-semibold text-utama">
          {produk.kategori}
        </p>
        <h3 className="font-semibold leading-snug group-hover:text-utama">{produk.nama}</h3>
        <LabelHarga harga={produk.harga} />
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-utama">
          Lihat detail
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5"
          >
            <path d="M4 10h12m-5-5 5 5-5 5" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
