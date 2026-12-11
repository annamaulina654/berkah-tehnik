"use client";

// Membuka dialog cetak browser; pilih "Simpan sebagai PDF" untuk file PDF.
export default function TombolCetak() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-garis bg-latar px-4 text-sm font-semibold text-teks transition-colors duration-200 hover:border-utama hover:text-utama"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M7 14h10v7H7z" />
      </svg>
      Cetak / Simpan PDF
    </button>
  );
}
