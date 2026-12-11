// Service worker Berkah Tehnik (US-13).
// Yang disimpan di cache: halaman /offline, logo, ikon, dan file /_next/static/ (CSS/JS ber-hash)
// supaya halaman offline tampil rapi.
// Katalog, harga, /admin, /ajukan, Server Action, dan semua permintaan selain GET
// selalu lewat jaringan dan tidak pernah disimpan.

const VERSI_CACHE = "berkah-tehnik-v3";
const HALAMAN_OFFLINE = "/offline";
const LOGO = "/logo-berkah-tehnik.png";
const ISI_AWAL = [
  HALAMAN_OFFLINE,
  LOGO,
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-192.png",
  "/icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSI_CACHE)
      .then((cache) => cache.addAll(ISI_AWAL.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((daftar) =>
        Promise.all(daftar.filter((nama) => nama !== VERSI_CACHE).map((nama) => caches.delete(nama)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return; // Server Action (POST) dan lainnya: tidak disentuh.

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman: jaringan dulu, tanpa menyimpan. Jaringan gagal -> /offline dari cache.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(HALAMAN_OFFLINE).then((respons) => respons ?? Response.error())
      )
    );
    return;
  }

  // CSS/JS Next.js: nama file ber-hash dan tidak pernah berubah isinya, jadi aman cache-first.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheDulu(request));
    return;
  }

  // Logo di header dimuat lewat next/image (/_next/image?url=/logo-berkah-tehnik.png&w=...).
  // Saat offline, jawab dengan file logo asli dari cache.
  if (url.pathname === "/_next/image" && url.searchParams.get("url") === LOGO) {
    event.respondWith(fetch(request).catch(() => caches.match(LOGO).then((r) => r ?? Response.error())));
    return;
  }

  // Logo dan ikon: dari cache jika ada (hanya membaca, tidak menambah isi cache).
  if (ISI_AWAL.includes(url.pathname) && url.pathname !== HALAMAN_OFFLINE) {
    event.respondWith(caches.match(request).then((respons) => respons ?? fetch(request)));
  }
  // Selain itu (data katalog, RSC, foto layanan, halaman lain): biarkan browser
  // mengambil dari jaringan, tidak disimpan.
});

// Ambil dari cache; jika belum ada, ambil dari jaringan lalu simpan (hanya respons sukses).
async function cacheDulu(request) {
  const tersimpan = await caches.match(request);
  if (tersimpan) return tersimpan;

  const respons = await fetch(request);
  if (respons.ok && respons.type === "basic") {
    const cache = await caches.open(VERSI_CACHE);
    cache.put(request, respons.clone());
  }
  return respons;
}
