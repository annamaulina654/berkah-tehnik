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
    <div className="flex flex-col gap-3">
      <form action="/" method="get" role="search" className="flex flex-wrap gap-2">
        {kategori && <input type="hidden" name="kategori" value={kategori} />}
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
          className="min-w-0 flex-1 basis-56 rounded-lg border border-garis bg-latar px-3 py-2.5 text-base text-teks placeholder:text-teks-lembut focus:border-utama focus:outline-none"
        />
        <Tombol type="submit">Cari</Tombol>
        {adaFilter && (
          <Tombol href="/" varian="garis">
            Reset
          </Tombol>
        )}
      </form>

      <nav aria-label="Kategori layanan" className="-mx-1 overflow-x-auto px-1 pb-1">
        <ul className="flex gap-2 whitespace-nowrap text-sm">
          {[null, ...DAFTAR_KATEGORI].map((pilihan) => {
            const aktif = (kategori || null) === pilihan;
            return (
              <li key={pilihan ?? "semua"}>
                <Link
                  href={urlBeranda(pilihan, q)}
                  aria-current={aktif ? "page" : undefined}
                  className={`inline-block rounded-full border px-3 py-1.5 font-semibold ${
                    aktif
                      ? "border-utama bg-utama text-white"
                      : "border-garis bg-latar text-teks hover:border-utama"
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
