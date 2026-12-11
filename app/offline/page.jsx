import { toko } from "@/lib/toko";
import Wadah from "@/components/Wadah";

export const metadata = { title: `Offline | ${toko.nama}` };

// Halaman cadangan saat offline (US-13). Disimpan service worker, jadi tanpa query database.
export default function HalamanOffline() {
  return (
    <Wadah as="section" className="flex flex-col gap-4 py-12">
      <div className="flex max-w-prose flex-col gap-4">
      <h1 className="text-3xl font-extrabold leading-tight tracking-tight">Anda sedang offline</h1>
      <p className="text-lg text-teks">
        Anda sedang offline. Sambungkan internet untuk melihat layanan terbaru, atau hubungi kami di
        WhatsApp{" "}
        <a
          href={`https://wa.me/${toko.nomorWhatsApp}`}
          className="font-semibold text-utama underline underline-offset-4"
        >
          +{toko.nomorWhatsApp}
        </a>
        .
      </p>
      </div>
    </Wadah>
  );
}
