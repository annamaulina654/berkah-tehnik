import Link from "next/link";
import Tombol from "@/components/Tombol";

export const DAFTAR_KATEGORI = ["AC", "Elektronik besar", "Elektronik kecil", "Lainnya"];

// Buat URL beranda dari kategori dan kata kunci; parameter kosong tidak ditulis.
function urlBeranda(kategori, q) {
  const params = new URLSearchParams();
  if (kategori) params.set("kategori", kategori);
  if (q) params.set("q", q);
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

// Filter kategori dan pencarian di beranda. Tanpa JavaScript di browser:
// semuanya berupa tautan dan form GET, diproses di server lewat query URL.
export default function FilterLayanan({ kategori, q }) {
  const adaFilter = Boolean(kategori || q);

  return (
    <div className="flex flex-col gap-4">
      <form action="/" method="get" role="search" className="flex flex-wrap items-center gap-3">
        {kategori && <input type="hidden" name="kategori" value={kategori} />}
        <div className="flex h-[52px] min-w-0 flex-[1_1_320px] items-center gap-2.5 rounded-[14px] border border-garis bg-latar pr-1.5 pl-4 transition-[border-color,box-shadow] duration-200 focus-within:border-utama focus-within:ring-2 focus-within:ring-utama/20">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5 shrink-0 text-teks-lembut"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <label htmlFor="cari-layanan" className="sr-only">
            Cari layanan
          </label>
          <input
            id="cari-layanan"
            type="search"
            name="q"
            defaultValue={q}
            maxLength={50}
            placeholder="Cari layanan, contoh: kulkas"
            className="h-full min-w-0 flex-1 bg-transparent text-base text-teks placeholder:text-teks-lembut focus:outline-none"
          />
          <button
            type="submit"
            className="h-10 shrink-0 rounded-[10px] bg-utama px-[18px] text-sm font-bold text-white transition-colors duration-200 hover:bg-utama-gelap"
          >
            Cari
          </button>
        </div>
        {adaFilter && (
          <Tombol href="/" varian="garis" className="h-[52px] rounded-[14px]">
            Reset
          </Tombol>
        )}
      </form>

      {/* Di HP chip bisa digeser ke samping; tepi kiri-kanan ikut melebar sampai tepi layar. */}
      <nav
        aria-label="Kategori layanan"
        className="-mx-[18px] overflow-x-auto px-[18px] pb-1 sm:mx-0 sm:px-0"
      >
        <ul className="flex flex-nowrap gap-2 text-sm">
          {[null, ...DAFTAR_KATEGORI].map((pilihan) => {
            const aktif = (kategori || null) === pilihan;
            return (
              <li key={pilihan ?? "semua"} className="shrink-0">
                <Link
                  href={urlBeranda(pilihan, q)}
                  aria-current={aktif ? "page" : undefined}
                  className={`inline-flex h-11 items-center whitespace-nowrap rounded-full border px-[18px] font-bold transition-colors duration-200 ${
                    aktif
                      ? "border-utama bg-utama text-white"
                      : "border-garis bg-latar text-teks hover:border-utama hover:text-utama"
                  }`}
                >
                  {pilihan ?? "Semua"}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
