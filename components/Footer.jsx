import Link from "next/link";
import MunculSaatScroll from "@/components/MunculSaatScroll";
import { toko } from "@/lib/toko";

// 6285788586366 -> 0857-8858-6366
function formatNomor(nomor) {
  const lokal = nomor.startsWith("62") ? `0${nomor.slice(2)}` : nomor;
  return lokal.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

const tautan = [
  { href: "/#judul-produk", label: "Layanan" },
  { href: "/ajukan", label: "Ajukan servis" },
  { href: "/admin", label: "Masuk sebagai admin" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-aksen bg-permukaan">
      <MunculSaatScroll className="mx-auto grid max-w-5xl gap-8 px-4 py-10 text-sm text-teks md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-extrabold tracking-tight text-utama">{toko.nama}</p>
          <p className="max-w-xs leading-relaxed">{toko.tagline}</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-bold text-utama">Kontak</h2>
          <p className="leading-relaxed">{toko.alamat}</p>
          <p>
            WhatsApp:{" "}
            <a
              href={`https://wa.me/${toko.nomorWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-utama underline underline-offset-4 hover:text-utama-gelap"
            >
              {formatNomor(toko.nomorWhatsApp)}
            </a>
          </p>
          <p>Wilayah layanan: Bangkalan dan Surabaya</p>
          <p>{toko.jamBuka}</p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-col gap-2">
          <h2 className="font-bold text-utama">Tautan</h2>
          <ul className="flex flex-col">
            {tautan.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="inline-flex min-h-11 items-center underline-offset-4 transition-colors duration-200 hover:text-utama hover:underline"
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </MunculSaatScroll>
    </footer>
  );
}
