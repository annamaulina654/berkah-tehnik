import Image from "next/image";
import Link from "next/link";
import Wadah from "@/components/Wadah";
import { toko } from "@/lib/toko";

// 6285788586366 -> 0857-8858-6366
function formatNomor(nomor) {
  const lokal = nomor.startsWith("62") ? `0${nomor.slice(2)}` : nomor;
  return lokal.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

const tautan = [
  { href: "/#layanan", label: "Layanan" },
  { href: "/ajukan", label: "Ajukan servis" },
  { href: "/admin", label: "Masuk sebagai admin" },
];

export default function Footer() {
  return (
    <footer id="kontak" className="bg-utama-gelap pt-16 pb-7 text-[14.5px] text-white/75">
      <Wadah>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
              <Image
                src="/logo-berkah-tehnik.png"
                alt=""
                width={42}
                height={42}
                className="h-[42px] w-[42px] shrink-0 rounded-full bg-white"
              />
              {toko.nama}
            </p>
            <p className="mt-3.5 max-w-xs leading-relaxed">{toko.tagline}.</p>
          </div>

          <div>
            <h2 className="mb-3.5 text-[15px] font-bold text-white">Kontak</h2>
            <ul className="flex flex-col gap-2.5 leading-relaxed">
              <li>
                WhatsApp{" "}
                <a
                  href={`https://wa.me/${toko.nomorWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                >
                  {formatNomor(toko.nomorWhatsApp)}
                </a>
              </li>
              <li>{toko.alamat}</li>
              <li>{toko.jamBuka}</li>
            </ul>
          </div>

          <nav aria-label="Tautan footer">
            <h2 className="mb-3.5 text-[15px] font-bold text-white">Tautan</h2>
            <ul className="flex flex-col">
              {tautan.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="inline-flex min-h-10 items-center underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-white"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-11 flex flex-col gap-1.5 border-t border-white/10 pt-5 text-[13px] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {toko.nama}</span>
          <span>Bangkalan · Surabaya</span>
        </div>
      </Wadah>
    </footer>
  );
}
