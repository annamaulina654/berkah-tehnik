// Tampilan kosong atau gagal: ikon dalam lingkaran, judul, pesan singkat, dan aksi.
// Bisa dipakai di Server Component maupun Client Component (tanpa hook).
const ikon = {
  "kotak-masuk": (
    <>
      <path d="M3 13h4.5l1.5 3h6l1.5-3H21" />
      <path d="M5.4 5.6A1 1 0 0 1 6.3 5h11.4a1 1 0 0 1 .9.6L21 13v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z" />
    </>
  ),
  cari: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  alat: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.2-.6-.6-2.2 2.2-2.6Z" />
  ),
  daftar: (
    <>
      <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z" />
      <path d="M16 5h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2" />
      <path d="m9 13.5 2 2 4-4" />
    </>
  ),
  peringatan: (
    <>
      <path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4M12 17h.01" />
    </>
  ),
};

export default function KeadaanKosong({
  ikon: namaIkon = "kotak-masuk",
  judul,
  pesan,
  aksi,
  varian = "kosong", // "kosong" | "gagal"
  ukuran = "normal", // "normal" | "kecil"
  className = "",
}) {
  const gagal = varian === "gagal";
  const kecil = ukuran === "kecil";

  return (
    <div
      role={gagal ? "alert" : undefined}
      className={`flex animate-muncul flex-col items-center rounded-[20px] border-2 border-dashed text-center ${
        gagal ? "border-bahaya/25 bg-latar" : "border-garis bg-latar"
      } ${kecil ? "gap-2.5 px-5 py-7" : "gap-3 px-6 py-10"} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-full ${
          gagal ? "bg-bahaya/10 text-bahaya" : "bg-aksen-lembut text-utama"
        } ${kecil ? "h-14 w-14" : "h-[72px] w-[72px]"}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={kecil ? "h-7 w-7" : "h-9 w-9"}
        >
          {ikon[namaIkon] ?? ikon["kotak-masuk"]}
        </svg>
      </span>
      <p className={`font-extrabold tracking-tight text-teks ${kecil ? "text-base" : "text-lg"}`}>{judul}</p>
      {pesan && <p className="line-clamp-2 max-w-md text-sm leading-relaxed text-teks-lembut">{pesan}</p>}
      {aksi && <div className="mt-2 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center">{aksi}</div>}
    </div>
  );
}
