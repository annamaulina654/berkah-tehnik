import LabelHarga from "@/components/LabelHarga";
import Tombol from "@/components/Tombol";
import TombolHapusLayanan from "@/components/TombolHapusLayanan";

// Daftar layanan di /admin. Data tetap dari tabel `produk`.
// HP: kartu. Desktop (md ke atas): tabel.
export default function TabelProduk({ daftarProduk }) {
  return (
    <>
      <ul className="flex flex-col gap-3 md:hidden">
        {daftarProduk.map((layanan) => (
          <li
            key={layanan.id}
            className="rounded-2xl border border-garis bg-latar p-4 shadow-[0_12px_30px_-20px_rgb(11_46_89/0.35)]"
          >
            <div className="flex items-start gap-3.5">
              <Foto layanan={layanan} className="h-16 w-16" />
              <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
                <p className="font-bold leading-snug text-teks">{layanan.nama}</p>
                <PillKategori kategori={layanan.kategori} />
                <LabelHarga harga={layanan.harga} />
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2 border-t border-garis pt-3">
              {/* US-09 (bonus): ubah layanan */}
              <Tombol href={`/admin/produk/${layanan.id}/ubah`} varian="garis" className="flex-1">
                Ubah
              </Tombol>
              <TombolHapusLayanan id={layanan.id} nama={layanan.nama} />
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-hidden rounded-[20px] border border-garis bg-latar shadow-[0_24px_60px_-30px_rgb(11_46_89/0.3)] md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-garis bg-permukaan/70 text-teks-lembut">
            <tr>
              <th scope="col" className="px-5 py-3.5 font-semibold">Layanan</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Kategori</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Harga</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                <span className="sr-only">Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-garis">
            {daftarProduk.map((layanan) => (
              <tr key={layanan.id} className="transition-colors duration-200 hover:bg-permukaan/50">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Foto layanan={layanan} className="h-12 w-12" />
                    <span className="font-bold text-teks">{layanan.nama}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <PillKategori kategori={layanan.kategori} />
                </td>
                <td className="px-5 py-3.5">
                  <LabelHarga harga={layanan.harga} />
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-2">
                    {/* US-09 (bonus): ubah layanan */}
                    <Tombol href={`/admin/produk/${layanan.id}/ubah`} varian="garis">
                      Ubah
                    </Tombol>
                    <TombolHapusLayanan id={layanan.id} nama={layanan.nama} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Foto({ layanan, className }) {
  if (!layanan.foto_url) {
    return <span aria-hidden="true" className={`shrink-0 rounded-xl bg-permukaan ${className}`} />;
  }
  return <img src={layanan.foto_url} alt="" className={`shrink-0 rounded-xl bg-permukaan object-cover ${className}`} />;
}

function PillKategori({ kategori }) {
  if (!kategori) return null;
  return (
    <span className="inline-block rounded-full bg-aksen-lembut px-2.5 py-0.5 text-xs font-bold text-harga">
      {kategori}
    </span>
  );
}
