"use client";

import Tombol from "@/components/Tombol";

// Aksi "Muat ulang" untuk tampilan gagal: memuat ulang halaman yang sedang dibuka.
export default function TombolMuatUlang({ label = "Muat ulang" }) {
  return (
    <Tombol type="button" varian="garis" onClick={() => window.location.reload()}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8" />
        <path d="M21 3v5h-5" />
      </svg>
      {label}
    </Tombol>
  );
}
