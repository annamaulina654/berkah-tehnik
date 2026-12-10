import Image from "next/image";
import Link from "next/link";
import Tombol from "@/components/Tombol";
import { toko } from "@/lib/toko";

export default function Header() {
  return (
    <header className="group sticky top-0 z-40 border-b border-garis/80 bg-latar/95 supports-[backdrop-filter]:bg-latar/75 supports-[backdrop-filter]:backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 rounded-lg text-lg font-extrabold tracking-tight text-utama"
        >
          {/* hover: di Tailwind 4 hanya aktif di perangkat yang mendukung hover. */}
          <Image
            src="/logo-berkah-tehnik.png"
            alt="Logo Berkah Tehnik"
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0 group-hover:animate-putar-pelan"
          />
          <span className="truncate">{toko.nama}</span>
        </Link>
        <Tombol href="/ajukan" ukuran="kecil" className="shrink-0">
          Ajukan servis
        </Tombol>
      </div>
    </header>
  );
}
