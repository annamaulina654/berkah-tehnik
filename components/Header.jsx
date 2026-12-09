import Image from "next/image";
import Link from "next/link";
import { toko } from "@/lib/toko";

export default function Header() {
  return (
    <header className="border-b border-garis bg-latar">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-utama"
        >
          <Image
            src="/logo-berkah-tehnik.png"
            alt="Logo Berkah Tehnik"
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0"
          />
          <span>{toko.nama}</span>
        </Link>
      </div>
    </header>
  );
}
