# Panduan Tampilan

Ikuti panduan ini setiap kali membuat atau mengubah tampilan, supaya semua halaman terlihat konsisten. Untuk menyesuaikan dengan usahamu, ganti nilai warna di `app/globals.css` (bagian `@theme`) dan isi `lib/toko.js`.

## Warna

Warna mengikuti identitas Berkah Tehnik: biru tua (`utama`) sebagai warna utama, turquoise (`aksen`, `harga`) hanya sebagai aksen, putih (`latar`), dan abu-abu (`permukaan`, `garis`, `teks-lembut`). Kesan yang dituju: rapi, sejuk, bisa dipercaya.

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `latar` | `#ffffff` | Latar halaman dan kartu |
| `permukaan` | `#f1f5f9` | Latar bagian sekunder, footer, kepala tabel |
| `garis` | `#e2e8f0` | Garis tepi dan pemisah |
| `teks` | `#1e293b` | Teks utama |
| `teks-lembut` | `#64748b` | Teks pendukung: kategori, keterangan |
| `utama` | `#0b2e59` | Tombol utama, tautan aktif, nama toko |
| `utama-gelap` | `#071f3d` | Tombol utama saat disorot, latar footer, teks di atas hijau WhatsApp |
| `utama-terang` | `#12407a` | Gradasi dan sorotan di bagian berlatar biru tua |
| `aksen` | `#14b8c4` | Hiasan saja: garis aksen, ikon, titik penanda. Jangan untuk teks (kontras di latar putih kurang) |
| `aksen-lembut` | `#e6f7f8` | Latar lembut untuk sorotan kecil atau badge |
| `wa` / `wa-gelap` | `#25d366` / `#128c4a` | Tombol WhatsApp. Teks dan ikon di atas `wa` memakai `utama-gelap`, bukan putih (kontras putih di hijau ini terlalu rendah) |
| `harga` / `harga-latar` | `#0e6f78` / `#d9f4f5` | Label harga |
| `bahaya` | `#b42318` | Aksi hapus dan pesan error |

Pakai sebagai kelas Tailwind, misalnya `bg-utama`, `text-teks-lembut`, `border-garis`. Jangan menulis kode warna langsung di kelas.

## Huruf

- Satu jenis huruf: Plus Jakarta Sans.
- Judul halaman: `text-2xl` sampai `text-5xl`, `font-extrabold`.
- Teks biasa: ukuran bawaan, panjang baris maksimal sekitar 70 karakter (`max-w-prose`).
- Tulisan memakai huruf kecil biasa (sentence case), bukan HURUF BESAR semua.

## Komponen

Gunakan komponen yang sudah ada sebelum membuat yang baru:

| Komponen | Fungsi |
| --- | --- |
| `Tombol` | Tombol dan tautan berbentuk tombol (varian `utama`, `garis`, `bahaya`; ukuran `normal`, `kecil`). Tinggi minimal 44 px |
| `Wadah` | Pembatas lebar konten: maksimal 1200 px, jarak tepi 18 px di HP dan 24 px di layar lebar |
| `TombolWhatsAppMelayang` | Tombol WhatsApp bulat di kanan bawah, tampil di semua halaman kecuali `/admin` |
| `PenyediaToast` / `useToast` | Notifikasi toast (`components/Toast.jsx`), sudah terpasang di `app/layout.jsx` |
| `DialogKonfirmasi` | Dialog modal untuk aksi berbahaya (misalnya hapus) |
| `MunculSaatScroll` | Pembungkus agar konten muncul halus saat pertama masuk layar |
| `Input` | Kolom isian beserta label, termasuk textarea |
| `KartuProduk` | Kartu di katalog |
| `TabelProduk` | Daftar produk di halaman admin |
| `FormProduk` | Form tambah dan ubah produk |
| `NavAdmin` | Menu di halaman admin |

## Tata letak

- `<main>` tidak punya batas lebar. Setiap halaman membungkus isinya dengan `Wadah`; bagian beranda yang lebar penuh hanya membungkus isinya. Halaman admin sudah dibungkus lewat `app/admin/layout.jsx`.
- Katalog: kartu horizontal, 1 kolom di HP, 2 kolom di tablet, 3 kolom di layar lebar.
- Label kecil di atas judul bagian memakai `text-harga` (bukan `aksen`, kontrasnya kurang) dan huruf kecil biasa.
- Selalu cek tampilan di lebar HP (sekitar 390 px).

- Header menempel di atas (sticky), latar putih semi transparan dengan blur dan garis bawah tipis: logo, nama toko, menu (Layanan, Cara Kerja, Wilayah, Kontak), dan tombol hijau "Chat WhatsApp". Di bawah 1024 px menu disembunyikan; di HP tombol WhatsApp hanya ikon.
- Footer berlatar `utama-gelap` dengan `id="kontak"`: tiga kolom di desktop (identitas, kontak, tautan), dua di tablet, satu di HP.

## Gerak (motion)

Gerak dipakai seperlunya, halus, dan tidak mengganggu.

| Animasi | Kelas | Dipakai untuk |
| --- | --- | --- |
| `muncul` | `animate-muncul` atau komponen `MunculSaatScroll` | Fade + geser naik 12 px, 500 ms ease-out. Untuk bagian yang masuk layar |
| `putar` | `animate-putar-pelan` (6 detik) atau `animate-putar` (30 detik) | Ikon roda gigi. Hanya sebagai hiasan |
| `hembus` | `animate-hembus` | Garis angin (ilustrasi AC), geser horizontal 10 px berulang, 2,8 detik |
| `apung` | `animate-apung` | Kartu kecil yang melayang naik turun 8 px, 5 detik |
| `denyut` | `animate-denyut` | Cincin yang membesar dan memudar di tombol WhatsApp melayang, 2,4 detik |

- Transisi hover: 200 ms `ease-out`, hanya warna dan bayangan. Jangan menggeser tata letak.
- Efek hover memakai varian `hover:` Tailwind, yang otomatis hanya aktif di perangkat yang mendukung hover.
- Jangan pasang paket animasi (misalnya framer-motion); cukup CSS di `app/globals.css`.
- Fokus keyboard (`focus-visible`) harus selalu terlihat jelas: garis biru tua 3 px.

### Reduced motion

- Jika pengguna mengaktifkan `prefers-reduced-motion: reduce`, semua animasi dan transisi dimatikan di `app/globals.css`.
- Konten tidak boleh bergantung pada animasi untuk terlihat: elemen `muncul-saat-scroll` tetap tampil penuh saat animasi mati, saat JavaScript mati, atau saat browser tidak punya `IntersectionObserver`.

## Notifikasi

Pakai toast dari `useToast()` untuk pesan berhasil atau gagal umum. Jangan menulis paragraf pesan berhasil/gagal di dalam form.

| Jenis | Tampilan | Lama tampil | Peran untuk pembaca layar |
| --- | --- | --- | --- |
| Berhasil | Garis kiri hijau, ikon centang | Hilang sendiri setelah 4 detik | `role="status"` (polite) |
| Gagal | Garis kiri merah (`bahaya`), ikon silang | Bertahan sampai ditutup | `role="alert"` |
| Info | Garis kiri biru (`utama`), ikon i | Hilang sendiri setelah 6 detik | `role="status"` (polite) |

- Kartu putih, sudut 14 px, bayangan, tombol tutup. Maksimal 3 toast sekaligus (yang terlama hilang).
- Posisi: atas tengah di HP, kanan atas di desktop, di bawah header. Tidak boleh menutupi tombol WhatsApp melayang atau menu bawah admin.
- Masuk dengan geser dari atas + fade (`animate-masuk-atas`); mati saat reduced motion.
- Dari form dengan Server Action: panggil `useToastHasil(state)` (atau `toast.dariHasil(state)` di `useEffect`). Ia memilih sendiri: error per kolom → toast gagal "Periksa kembali isian yang ditandai.", berhasil → toast hijau, gagal → toast merah.
- Error per kolom tetap di bawah kolomnya: teks kecil merah, garis kolom merah, dan `aria-invalid` + `aria-describedby`.
- Setelah redirect, tampilkan toast lewat `?notif=<kunci>`. Kunci dan teksnya hanya di `lib/notifikasi.js`; teks dari URL tidak pernah ditampilkan. `?notif` dihapus otomatis dari URL setelah toast tampil.
- Jika komponen bisa hilang setelah aksi berhasil (misalnya baris yang dihapus), panggil toast di dalam fungsi aksinya, bukan di `useEffect`.
- Konfirmasi aksi berbahaya memakai `DialogKonfirmasi`, bukan `window.confirm`. Fokus awal ke "Batal"; Esc atau klik latar menutup.
- Pengecualian: form Ajukan servis yang berhasil memakai kartu sukses besar di tempat form (nomor permintaan, "Salin nomor", ringkasan WhatsApp, "Ajukan servis lain"), bukan toast.

## Bahasa

- Gunakan bahasa Indonesia yang singkat dan jelas.
- Label tombol menyebut aksinya: "Simpan produk", bukan "Submit".
- Pesan error menjelaskan apa yang salah dan cara memperbaikinya.
