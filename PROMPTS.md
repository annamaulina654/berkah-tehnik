# Jurnal Prompt

Catat prompt penting selama membangun aplikasi: apa yang kamu minta, hasilnya, dan perbaikan yang dilakukan. Beri tanda **[SENDIRI]** untuk prompt yang kamu tulis sendiri (bukan dari lembar kerja).

Keterangan sumber: prompt bertanda *(disusun dengan bantuan Claude)* disusun bersama asisten AI berdasarkan PRD Berkah Tehnik, lalu dijalankan dan diperiksa sendiri.

## Persiapan 1: Identitas dan warna Berkah Tehnik

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, DESIGN.md, docs/PRD.md, dan lib/toko.js. Aplikasi ini
adalah katalog layanan servis untuk usaha Berkah Tehnik (pasang dan servis AC
serta elektronik rumah tangga), dibangun dari template Katalog UMKM.

Tugas: kerjakan HANYA persiapan identitas, tanpa menyambungkan database.
1. lib/toko.js: nama "Berkah Tehnik"; tagline "Pasang & servis AC serta
   elektronik rumah tangga di Bangkalan dan Surabaya"; nomorWhatsApp
   "6285788586366"; alamat "Kmp. Pangloros, Desa Ba'engas, Kec. Labang,
   Kab. Bangkalan"; jamBuka "Jadwal kunjungan via WhatsApp".
2. app/globals.css bagian @theme: ganti nilai warna tanpa mengganti nama token:
   latar #ffffff, permukaan #f1f5f9, garis #e2e8f0, teks #1e293b,
   teks-lembut #64748b, utama #0b2e59, utama-gelap #071f3d,
   harga #0e6f78, harga-latar #d9f4f5, bahaya #b42318.
3. DESIGN.md: perbarui tabel warna dengan nilai baru di atas. Tambahkan bahwa
   warna mengikuti identitas Berkah Tehnik (biru tua, turquoise, putih, abu-abu).
4. AGENTS.md: tambahkan bagian "Konteks Berkah Tehnik" berisi:
   - Tabel produk dipakai untuk menyimpan LAYANAN servis. Nama tabel dan kolom
     tetap, tetapi semua teks di tampilan memakai kata "layanan", bukan "produk".
   - Harga tidak ditampilkan dalam angka. Tampilkan teks
     "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi".
   - Fitur khusus klien (US-K1 formulir permintaan servis, US-K2 kelola
     permintaan) dijelaskan di docs/PRD.md dan dikerjakan setelah US-01 s.d. US-06.

Batas: jangan mengubah file lain, jangan menyambungkan Supabase, jangan
memasang paket baru, jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Pastikan teks putih di atas warna
utama dan teks warna harga di atas harga-latar tetap terbaca.
```

**Hasil:** Nama Berkah Tehnik, tagline, dan keterangan jadwal tampil di beranda. Warna utama berganti dari hijau ke biru tua. Kartu katalog masih berisi data contoh (sesuai rencana, diganti di US-01).

**Perbaikan:** Tidak ada.

## Persiapan 2: Logo di header dan ikon tab

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md dan DESIGN.md. Logo Berkah Tehnik sudah ada di
public/logo-berkah-tehnik.png (persegi 256x256, latar putih).

Tugas: tampilkan logo di components/Header.jsx, di sebelah kiri nama toko.
Pakai komponen Image dari next/image, ukuran 44x44 px, alt="Logo Berkah Tehnik".
Logo dan nama toko tetap menjadi satu tautan ke beranda, sejajar di tengah
secara vertikal dengan jarak kecil di antaranya.

Batas: hanya ubah components/Header.jsx. Jangan ubah warna, halaman lain,
atau memasang paket baru. Jangan menjalankan Git.

Pemeriksaan: header tetap rapi di layar HP lebar 390 px. Jelaskan file
yang berubah.
```

**Hasil:** Logo tampil di kiri nama toko pada header. Ikon tab browser memakai logo dari `app/icon.png` (disalin manual, tanpa prompt).

**Perbaikan:** Tidak ada. File logo asli (1280x1280) diperkecil dulu menjadi 256x256 agar ringan.

## US-01 Katalog dari database

**Persiapan data (tanpa prompt):** Data contoh 60 produk diganti dengan 9 layanan Berkah Tehnik lewat Supabase SQL Editor. Ikon layanan disimpan di `public/layanan/`. Tabel tetap bernama `produk` sesuai aturan template; harga diisi 0 karena harga servis menyesuaikan kerusakan (keputusan pemilik).

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md (termasuk bagian Konteks Berkah Tehnik), DESIGN.md,
docs/user-stories.md bagian US-01, dan docs/rancangan-teknis.md. Periksa
app/page.jsx, components/KartuProduk.jsx, lib/format.js, dan lib/toko.js.

Tugas: kerjakan US-01. Tabel produk berisi layanan servis Berkah Tehnik.
1. Buat koneksi Supabase untuk server sesuai docs/rancangan-teknis.md
   (memakai SUPABASE_URL dan SUPABASE_SECRET_KEY, hanya di server).
2. app/page.jsx: ambil semua baris tabel produk di sisi server, urutkan
   berdasarkan id. Jangan memakai lib/data-contoh.js lagi.
3. Ubah teks judul bagian "Produk kami" menjadi "Layanan kami".
4. KartuProduk: tampilkan foto, kategori, nama, dan label harga.
   Jika harga > 0 tampilkan "Mulai " + format rupiah (pakai formatRupiah).
   Jika harga 0 tampilkan "Harga menyesuaikan kerusakan".
5. Jika tidak ada data, tampilkan "Belum ada layanan". Jika query gagal,
   tampilkan "Layanan gagal dimuat. Coba muat ulang halaman." Pesan kosong
   dan pesan gagal harus berbeda.
6. Hapus CatatanBelumAktif dari halaman ini.

Batas: jangan ubah halaman detail, admin, atau warna. Jangan mengubah RLS
atau docs/schema.sql. Jangan memasang paket baru. Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah dan cara mengetesnya (data tampil,
kosong, dan gagal).
```

**Hasil:** 9 layanan Berkah Tehnik tampil di beranda dari tabel `produk` di Supabase, lengkap dengan ikon, kategori, nama, dan label harga. Judul bagian menjadi "Layanan kami".

**Perbaikan:** Saat pertama dijalankan muncul error `Gagal memuat layanan: "Invalid path specified in request URL"`. Penyebabnya nilai `SUPABASE_URL` di `.env.local` tidak berformat `https://<project>.supabase.co`. Setelah diganti dengan Project URL dari Supabase dan server dev di-restart (Ctrl+C lalu `npm run dev`), layanan tampil. Error ini juga membuktikan pesan gagal memuat sudah berjalan.

## US-02 Detail layanan

**Prompt:**

**Hasil:**

**Perbaikan:**

## US-03 Pesan via WhatsApp

**Prompt:**

**Hasil:**

**Perbaikan:**

## US-04 Login admin

**Prompt:**

**Hasil:**

**Perbaikan:**

## US-05 Ganti password

**Prompt:**

**Hasil:**

**Perbaikan:**

## US-06 Proteksi halaman admin

**Prompt:**

**Hasil:**

**Perbaikan:**

## Debugging dan fitur bonus

Tambahkan bagian baru untuk setiap error yang kamu perbaiki atau fitur bonus yang kamu kerjakan.
