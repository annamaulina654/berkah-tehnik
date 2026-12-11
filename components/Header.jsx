import Image from "next/image";
import Link from "next/link";
import IkonWhatsApp from "@/components/IkonWhatsApp";
import Wadah from "@/components/Wadah";
import { toko } from "@/lib/toko";

const menu = [
  { href: "/#layanan", label: "Layanan" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
  { href: "/#wilayah", label: "Wilayah" },
  { href: "/#kontak", label: "Kontak" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-garis bg-latar/95 supports-[backdrop-filter]:bg-latar/88 supports-[backdrop-filter]:backdrop-blur-md">
      <Wadah className="flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 rounded-lg text-utama">
          <Image
            src="/logo-berkah-tehnik.png"
            alt="Logo Berkah Tehnik"
            width={42}
            height={42}
            priority
            className="h-[42px] w-[42px] shrink-0"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-lg font-extrabold tracking-tight">{toko.nama}</span>
            <span className="hidden text-xs font-semibold text-teks-lembut sm:block">
              Servis AC &amp; Elektronik
            </span>
          </span>
        </Link>

        <nav aria-label="Menu utama" className="hidden lg:block">
          <ul className="flex gap-8 text-[15px] font-semibold text-teks">
            {menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="transition-colors duration-200 hover:text-utama">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={`https://wa.me/${toko.nomorWhatsApp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-wa text-sm font-bold text-utama-gelap transition-[background-color,box-shadow] duration-200 ease-out hover:shadow-md hover:brightness-95 sm:w-auto sm:px-4"
        >
          <IkonWhatsApp />
          <span className="sr-only sm:not-sr-only">Chat WhatsApp</span>
        </a>
      </Wadah>
    </header>
  );
}
