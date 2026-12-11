import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DaftarServiceWorker from "@/components/DaftarServiceWorker";
import TombolWhatsAppMelayang from "@/components/TombolWhatsAppMelayang";
import HanyaPublik from "@/components/HanyaPublik";
import { PenyediaToast } from "@/components/Toast";
import { toko } from "@/lib/toko";

// Font di-host sendiri oleh Next.js (tanpa permintaan ke Google saat halaman dibuka).
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata = {
  title: toko.nama,
  description: toko.tagline,
};

export const viewport = {
  themeColor: "#0b2e59",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <PenyediaToast>
          <HanyaPublik>
            <Header />
          </HanyaPublik>
          <main className="flex-1">{children}</main>
          <HanyaPublik>
            <Footer />
          </HanyaPublik>
          <TombolWhatsAppMelayang />
          <DaftarServiceWorker />
        </PenyediaToast>
      </body>
    </html>
  );
}
