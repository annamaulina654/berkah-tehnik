import LabelHarga from "@/components/LabelHarga";
import Tombol from "@/components/Tombol";
import TombolHapusLayanan from "@/components/TombolHapusLayanan";

// Tabel layanan di /admin. Data tetap dari tabel `produk`.
export default function TabelProduk({ daftarProduk }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-garis">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-permukaan text-teks-lembut">
          <tr>
            <th className="px-4 py-3 font-semibold">Layanan</th>
            <th className="px-4 py-3 font-semibold">Kategori</th>
            <th className="px-4 py-3 font-semibold">Harga</th>
            <th className="px-4 py-3 font-semibold">
              <span className="sr-only">Aksi</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {daftarProduk.map((layanan) => (
            <tr key={layanan.id} className="border-t border-garis">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  {layanan.foto_url && (
                    <img src={layanan.foto_url} alt="" className="h-10 w-10 rounded-md object-cover" />
                  )}
                  <span className="font-semibold">{layanan.nama}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-teks-lembut">{layanan.kategori}</td>
              <td className="px-4 py-3">
                <LabelHarga harga={layanan.harga} />
              </td>
              <td className="px-4 py-3">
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
  );
}
