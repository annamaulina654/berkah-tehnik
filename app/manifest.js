import { toko } from "@/lib/toko";

// US-13: web app manifest, otomatis ditautkan Next.js di <head> sebagai /manifest.webmanifest.
export default function manifest() {
  return {
    name: toko.nama,
    short_name: toko.nama.slice(0, 20),
    description: toko.tagline,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b2e59",
    lang: "id",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
