import { formatRupiah } from "@/lib/format";

// Label harga layanan, dipakai di kartu katalog dan halaman detail.
// ukuran "kecil" untuk kartu, "besar" untuk halaman detail.
export default function LabelHarga({ harga, ukuran = "kecil" }) {
  const besar = ukuran === "besar";
  const teks =
    harga > 0
      ? `Mulai ${formatRupiah(harga)}`
      : besar
        ? "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi"
        : "Harga menyesuaikan kerusakan";

  return (
    <p
      className={`self-start rounded-md bg-harga-latar font-bold text-harga ${
        besar ? "px-3 py-1 text-xl" : "mt-auto px-2 py-0.5 text-sm"
      }`}
    >
      {teks}
    </p>
  );
}
