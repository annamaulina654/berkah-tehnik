import { toko } from "@/lib/toko";
import { formatRupiah } from "@/lib/format";

// US-03: membuka WhatsApp toko dengan pesan terisi nama dan keterangan harga layanan.
// Pesan hanya disiapkan; pengunjung sendiri yang menekan kirim di WhatsApp.
// Tanpa `produk` (misalnya saat pencarian kosong), pesan berisi pertanyaan umum.
export default function TombolWhatsApp({ produk }) {
  let pesan = `Halo ${toko.nama}, saya ingin bertanya tentang layanan servis. Keluhan saya: `;
  if (produk) {
    const keteranganHarga =
      produk.harga > 0 ? `mulai ${formatRupiah(produk.harga)}` : "harga menyesuaikan kerusakan";
    pesan = `Halo ${toko.nama}, saya ingin memesan ${produk.nama} (${keteranganHarga}). Keluhan saya: `;
  }
  const tautan = `https://wa.me/${toko.nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;

  return (
    <a
      href={tautan}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-wa px-[22px] text-[15px] font-bold text-utama-gelap transition-[filter,box-shadow] duration-200 ease-out hover:shadow-md hover:brightness-95 sm:w-auto sm:self-start"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
      </svg>
      Pesan via WhatsApp
    </a>
  );
}
