import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DaftarServiceWorker from "@/components/DaftarServiceWorker";
import TombolWhatsAppMelayang from "@/components/TombolWhatsAppMelayang";
import { toko } from "@/lib/toko";

export const metadata = {
  title: toko.nama,
  description: toko.tagline,
};

export const viewport = {
  themeColor: "#0b2e59",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <TombolWhatsAppMelayang />
        <DaftarServiceWorker />
      </body>
    </html>
  );
}
