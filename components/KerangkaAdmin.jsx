"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wadah from "@/components/Wadah";
import { keluar } from "@/app/admin/actions";

// Kerangka halaman admin. Dipilih berdasarkan pathname (di klien), karena layout
// tidak dirender ulang saat pindah antara /admin/login dan halaman admin lain.
// /admin/login tampil polos (halaman itu membuat latarnya sendiri).
export default function KerangkaAdmin({ children }) {
  const path = usePathname() ?? "";
  if (path === "/admin/login") return children;

  return (
    <div className="flex min-h-screen flex-col bg-permukaan">
      <header className="sticky top-0 z-40 bg-utama text-white">
        <Wadah className="flex h-14 items-center justify-between gap-3">
          <Link href="/admin" className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-white">
            <Image
              src="/logo-berkah-tehnik.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-full bg-white"
            />
            <span className="truncate text-[15px] font-extrabold tracking-tight">Admin Berkah Tehnik</span>
          </Link>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold text-white/85 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
              <span className="hidden sm:inline">Lihat situs</span>
              <span className="sr-only sm:hidden">Lihat situs</span>
            </Link>
            <form action={keluar}>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/30 px-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-white"
              >
                Keluar
              </button>
            </form>
          </div>
        </Wadah>
      </header>

      {/* Ruang bawah ekstra di HP supaya konten tidak tertutup menu bawah. */}
      <Wadah className="flex-1 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-12">{children}</Wadah>
    </div>
  );
}
