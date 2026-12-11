"use client";

import { usePathname } from "next/navigation";
import IkonWhatsApp from "@/components/IkonWhatsApp";
import { toko } from "@/lib/toko";

// Tombol WhatsApp bulat di kanan bawah, tampil di semua halaman kecuali /admin.
// Cincin "denyut" mati otomatis jika pengguna memilih reduced motion (globals.css).
export default function TombolWhatsAppMelayang() {
  const path = usePathname() ?? "";
  if (path === "/admin" || path.startsWith("/admin/")) return null;

  // Di HP, halaman detail layanan punya bar tombol yang menempel di bawah: naikkan tombol ini.
  const diDetail = path.startsWith("/produk/");

  return (
    <a
      href={`https://wa.me/${toko.nomorWhatsApp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className={`fixed right-[22px] z-[60] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-wa text-utama-gelap shadow-[0_12px_28px_-8px_rgb(18_140_74/0.7)] transition-transform duration-200 ease-out before:absolute before:inset-0 before:animate-denyut before:rounded-full before:border-2 before:border-wa motion-safe:hover:scale-105 ${
        diDetail ? "bottom-36 md:bottom-[22px]" : "bottom-[22px]"
      }`}
    >
      <IkonWhatsApp className="h-7 w-7" />
    </a>
  );
}
