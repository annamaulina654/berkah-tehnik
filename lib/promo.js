import { toko } from "@/lib/toko";
import { formatRupiah } from "@/lib/format";

// Alamat situs dari header permintaan (dipanggil di server dengan hasil `await headers()`).
// Vercel mengisi x-forwarded-host/x-forwarded-proto; di localhost cukup header host.
export function alamatSitusDariHeader(daftarHeader) {
  const hostMentah = daftarHeader.get("x-forwarded-host") || daftarHeader.get("host") || "";
  const host = hostMentah.split(",")[0].trim();
  // Tolak nilai host yang aneh agar tidak ikut masuk ke teks promo.
  if (!/^[a-z0-9.-]+(:\d{1,5})?$/i.test(host)) return "";

  const protoMentah = (daftarHeader.get("x-forwarded-proto") || "").split(",")[0].trim();
  const lokal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host);
  const proto = protoMentah === "http" || protoMentah === "https" ? protoMentah : lokal ? "http" : "https";

  return `${proto}://${host}`;
}

// Teks promo WhatsApp disusun dari data layanan yang SUDAH tersimpan (tanpa AI).
// Hanya berisi data layanan dan toko; tidak ada data pelanggan.
export function buatTeksPromo(layanan, alamatSitus) {
  const harga =
    Number(layanan.harga) > 0
      ? `Mulai ${formatRupiah(layanan.harga).replace(/ /g, " ")}`
      : "menyesuaikan kerusakan, dicek dulu oleh teknisi";

  return [
    `*${layanan.nama.trim()}* - ${toko.nama}`,
    layanan.deskripsi.trim(),
    `Harga: ${harga}`,
    "Melayani Bangkalan dan Surabaya.",
    `Lihat detail: ${alamatSitus}/produk/${layanan.id}`,
    `Pesan via WhatsApp: https://wa.me/${toko.nomorWhatsApp}`,
  ].join("\n");
}
