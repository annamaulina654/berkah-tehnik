// Service worker Berkah Tehnik (US-13).
// Yang disimpan di cache: halaman /offline, logo, ikon, dan file /_next/static/ (CSS/JS ber-hash)
// supaya halaman offline tampil rapi.
// Katalog, harga, /admin, /ajukan, Server Action, dan semua permintaan selain GET
// selalu lewat jaringan dan tidak pernah disimpan.

const VERSI_CACHE = "berkah-tehnik-v5";
const HALAMAN_OFFLINE = "/offline";
const LOGO = "/logo-berkah-tehnik.png";
const ISI_AWAL = [
  HALAMAN_OFFLINE,
  LOGO,
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-192.png",
  "/icons/icon-maskable-512.png",
  "/icons/badge-96.png",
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

// ---------- Notifikasi push admin ----------
// Isi dari server (lib/push.js): { judul, isi, url, tag }. Tanpa data pribadi pelanggan.

// Hanya tautan di bawah /admin yang boleh dibuka dari notifikasi.
function urlAdmin(url) {
  return typeof url === "string" && /^\/admin(\/|$|\?)/.test(url) ? url : "/admin/permintaan";
}

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {};
  }
  event.waitUntil(
    self.registration.showNotification(data.judul || "Permintaan servis baru", {
      body: data.isi || "",
      icon: "/icons/icon-192.png", // logo berwarna, gambar besar di notifikasi
      badge: "/icons/badge-96.png", // ikon kecil putih transparan untuk status bar Android
      tag: data.tag || "permintaan-baru", // berisi kode permintaan
      data: { url: urlAdmin(data.url) },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const tujuan = new URL(urlAdmin(event.notification.data?.url), self.location.origin);

  event.waitUntil(
    (async () => {
      const jendela = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      // 1. Jendela yang sudah membuka halaman tujuan: fokuskan.
      const sama = jendela.find((c) => new URL(c.url).pathname === tujuan.pathname);
      if (sama) return sama.focus();
      // 2. Jendela admin lain yang terbuka: fokuskan lalu pindah ke halaman tujuan.
      const admin = jendela.find((c) => /^\/admin(\/|$)/.test(new URL(c.url).pathname));
      if (admin) {
        await admin.focus();
        return "navigate" in admin ? admin.navigate(tujuan.href) : undefined;
      }
      // 3. Belum ada: buka jendela baru.
      return self.clients.openWindow(tujuan.href);
    })()
  );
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
