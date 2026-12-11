# PRD Berkah Tehnik v2 — Katalog Layanan Servis

Dec 6, 2026 · @zzz

Berkah Tehnik dibangun di atas template Katalog UMKM CHAT Online: **produk** pada template menjadi **layanan servis**, lalu ditambah dua penyesuaian ringan khusus klien, yaitu formulir permintaan servis dan pengelolaan permintaan.

| Komponen | Keputusan |
| --- | --- |
| Nama sistem | Katalog Layanan Servis Berkah Tehnik (web, responsif, bisa dipasang sebagai PWA) |
| URL | https://berkah-tehnik-z1lp.vercel.app |
| Repo | https://github.com/annamaulina654/berkah-tehnik |
| Pengguna | Pelanggan (tanpa login) dan admin (pengembang dan pemilik, satu akun bersama) |
| Fitur wajib program | Katalog layanan, detail layanan, pesan via WhatsApp, login/keluar, ganti password, proteksi admin |
| Penyesuaian khusus klien (maks. 2) | K1 Formulir permintaan servis dengan nomor permintaan · K2 Pengelolaan permintaan, status, dan kabar ke pelanggan |
| Fitur bonus | Kelola layanan (US-07–10), kategori + pencarian instan (US-11), PWA (US-13), AI draf deskripsi (US-14), upload foto (US-29), Ringkasan admin (US-30), teks promo otomatis, laporan CSV/PDF |
| Stack | Next.js 16, Supabase (database, Auth, Storage, RLS), Gemini API, Vercel, GitHub |
| Harga | Tidak ada angka; setiap layanan menampilkan "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi"; kolom harga diisi 0 |

## Catatan revisi v1 → v2

Revisi ini menyelaraskan PRD dengan ketentuan program dan materi Sesi 1–12. Isi hasil wawancara tidak diubah.

| Bagian | Perubahan | Alasan |
| --- | --- | --- |
| Lingkup | Fitur dipetakan ke US-01–US-10 template + US-K1, US-K2 | Ketentuan Sesi 4: fitur utama, tambahan, bonus, dan maks. dua penyesuaian ringan |
| Login admin | Email + password lewat Supabase Auth, sign-up dimatikan | Template memakai Supabase Auth, bukan username |
| Ganti password | Ditambahkan (US-05) | Fitur wajib program, belum ada di v1 |
| Tombol WhatsApp | Pesan terisi otomatis sesuai layanan yang dipilih | US-03 template |
| Harga | Kolom keterangan harga, bukan angka tetap | Hasil wawancara: harga tergantung kerusakan |
| Keamanan | RLS per tabel, secret key hanya di server, uji akses langsung | Materi Sesi 6, 8, 9 |
| Pengujian | Ditambah kondisi kosong/gagal/tidak ditemukan, uji tanpa izin, uji HP 390 px | Materi Sesi 3, 7, 8 |
| Pencatatan manual | Tetap ada, digabung ke K2 | Menjaga batas dua penyesuaian |

## Catatan revisi v2 → v2.1 (setelah implementasi)

Revisi 12 Desember 2026 menyesuaikan PRD dengan aplikasi yang sudah dibangun. Kebutuhan dan keputusan pemilik tidak berubah.

| Bagian | Perubahan | Alasan |
| --- | --- | --- |
| Data layanan | Disimpan di tabel `produk` bawaan template (bukan tabel baru `layanan`); tampilan memakai kata "layanan" | Aturan template: nama tabel dan kolom tidak diubah agar sesuai checklist dan user story |
| Status layanan | Tidak ada status aktif/nonaktif; layanan dihapus lewat dialog konfirmasi | Kolom `aktif` tidak ada di template; permintaan lama tetap tersimpan dan menampilkan "(layanan sudah dihapus)" |
| Nomor permintaan | Setiap permintaan punya kode `BT-XXXXXX` | Pelanggan punya pegangan saat menanyakan kabar |
| Kabar status | Tombol "Kabari pelanggan via WhatsApp" dengan pesan sesuai status | Sesuai keputusan pemilik: pemilik yang menghubungi pelanggan |
| Upload foto | Batas 3 MB, JPEG/PNG/WebP, isi file dicek di server | Mengikuti materi Sesi 11 (sebelumnya ditulis 2 MB) |
| Filter | Kategori dan pencarian disaring langsung di browser tanpa muat ulang | Layanan sedikit; hasil instan lebih nyaman |
| Fitur tambahan | Ringkasan admin, laporan CSV/PDF, teks promo otomatis, notifikasi toast | Membantu pemilik mengelola usaha; dicatat di bagian E.1 |

## A. Mengenal usaha

Berkah Tehnik adalah jasa pemasangan AC dan servis elektronik rumah tangga di Bangkalan yang melayani Bangkalan dan Surabaya.

Penanda sumber: **\[Wawancara\]** dari pemilik, **\[Materi Promosi\]** dari poster, **\[Usulan\]** rancangan pengembang, **\[Belum Diketahui\]** perlu dikonfirmasi.

| Data | Isi | Sumber |
| --- | --- | --- |
| Nama usaha | Berkah Tehnik | \[Wawancara\] \[Materi Promosi\] |
| Bidang | Pemasangan AC dan servis elektronik rumah tangga | \[Wawancara\] \[Materi Promosi\] |
| Alamat | Kmp. Pangloros, Desa Ba'engas, Kec. Labang, Kab. Bangkalan | \[Wawancara\] \[Materi Promosi\] |
| Wilayah layanan | Bangkalan dan Surabaya | \[Wawancara\] \[Materi Promosi\] |
| Kontak | 0857-8858-6366 (WhatsApp dan telepon); format tautan: 6285788586366 | \[Wawancara\] \[Materi Promosi\] |
| Identitas visual | Logo + warna biru tua, turquoise, putih, abu-abu | \[Materi Promosi\] |
| Pemilik | Kakak pengembang; mengizinkan logo, foto, nomor, dan alamat tampil di website | \[Wawancara\] |

### A.1 Layanan yang ditampilkan di katalog

Sembilan layanan awal dikelompokkan ke dua kategori agar cocok dengan fitur kategori dan pencarian (Sesi 11). \[Wawancara\] untuk layanan, \[Usulan\] untuk kategori.

| Layanan | Kategori | Metode yang umum |
| --- | --- | --- |
| Pemasangan AC | AC | Kunjungan teknisi |
| Servis AC (perbaikan dan cuci) | AC | Kunjungan teknisi |
| Servis kulkas | Elektronik besar | Kunjungan atau dibawa |
| Servis mesin cuci | Elektronik besar | Kunjungan atau dibawa |
| Servis dispenser | Elektronik kecil | Dibawa atau kunjungan |
| Servis magic com | Elektronik kecil | Dibawa ke tempat servis |
| Servis blender | Elektronik kecil | Dibawa ke tempat servis |
| Servis kipas angin | Elektronik kecil | Dibawa ke tempat servis |
| Servis elektronik lainnya (kecuali TV) | Lainnya | Konsultasi dulu |

Metode pada tabel hanya kebiasaan, bukan aturan. Hasil wawancara menyebut metode akhir selalu disepakati bersama pemilik.

### A.2 Harga, pembayaran, dan garansi

- Harga servis tergantung jenis dan tingkat kerusakan; tidak ada daftar harga tetap. \[Wawancara\]
- Pembayaran tunai setelah selesai; pekerjaan besar (misalnya pabrik) bisa transfer setelah selesai. \[Wawancara\]
- Garansi berbeda per pekerjaan, sekitar satu minggu untuk barang kecil dan lebih lama untuk barang besar. \[Wawancara\]
- Semua layanan menampilkan teks yang sama, "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi" dan "Garansi sesuai jenis kerusakan"; website tidak menulis angka harga atau lama garansi. \[Wawancara, 6 Desember 2026\]

## B. Pengguna dan masalah

Masalah utama: pelanggan harus bertanya langsung untuk tahu barang apa yang bisa diperbaiki, sedangkan permintaan servis hanya tersimpan di ingatan pemilik.

### B.1 Rumusan masalah

**Calon pelanggan Berkah Tehnik**, saat barang elektroniknya rusak dan mencari tempat servis, **kesulitan mengetahui layanan apa yang tersedia dan cara mengajukannya**, sehingga **pemilik menjawab pertanyaan yang sama berulang kali dan permintaan yang masuk lewat banyak saluran hanya bergantung pada ingatannya**.

### B.2 Pengguna

| Pengguna | Kebutuhan | Akses |
| --- | --- | --- |
| Pelanggan | Melihat layanan, wilayah, kontak; menghubungi via WhatsApp; mengirim permintaan servis | Tanpa login, hanya data publik |
| Admin (pengembang dan pemilik) | Mengelola layanan dan permintaan; mencatat permintaan dari pemilik | Login email + password |
| Pemilik (kakak) | Menghubungi pelanggan, memeriksa barang, menentukan harga, jadwal, dan teknisi | Bisa login sebagai admin dari HP |

Pengembang dan pemilik sama-sama bisa login sebagai admin. Pemilik yang menghubungi pelanggan; admin tidak memerlukan akses ke WhatsApp pribadi pemilik. \[Wawancara, 6 Desember 2026\]

### B.3 Proses saat ini dan buktinya

| Kondisi | Bukti dari wawancara |
| --- | --- |
| Informasi layanan belum terpusat | Pelanggan sering bertanya apakah barang tertentu bisa diperbaiki |
| Permintaan dari banyak saluran | WhatsApp, telepon, datang langsung, rekomendasi |
| Belum ada pencatatan | Data pelanggan dan pekerjaan mengandalkan ingatan |
| Penjadwalan manual | Jadwal lewat komunikasi langsung sesuai ketersediaan teknisi |
| Pemantauan belum terstruktur | Pemilik mengingat pekerjaan dari barang yang ada di tempat servis |

Alur saat ini: pelanggan menghubungi → pemilik mengidentifikasi kerusakan → bila perlu ganti komponen, pelanggan ditanya kesediaannya → harga ditentukan sesuai kerusakan → pelanggan dikabari saat selesai. \[Wawancara\]

## C. Tujuan dan lingkup

Tujuan versi pertama: pelanggan menemukan layanan Berkah Tehnik pada satu tautan, lalu menghubungi via WhatsApp atau mengirim permintaan; setiap permintaan tercatat dan statusnya bisa dipantau admin.

### C.1 Perubahan yang diharapkan

- Pelanggan tahu barang apa saja yang bisa diservis tanpa bertanya dulu.
- Pelanggan bisa menghubungi pemilik dengan pesan yang sudah menyebut layanan yang dipilih.
- Permintaan servis tersimpan dengan data pelanggan, barang, keluhan, dan status.
- Saluran lama (WhatsApp, telepon, datang langsung) tetap berjalan; website hanya tambahan.

### C.2 Lingkup fitur

| Tingkat | Kode | Fitur | Status |
| --- | --- | --- | --- |
| Utama | US-01 | Katalog layanan dari database | Selesai |
| Utama | US-02 | Detail layanan | Selesai |
| Utama | US-03 | Hubungi via WhatsApp dengan pesan terisi | Selesai |
| Tambahan | US-04 | Login dan keluar admin (dengan konfirmasi keluar) | Selesai |
| Tambahan | US-05 | Ganti password admin (dengan tombol lihat password) | Selesai |
| Tambahan | US-06 | Proteksi halaman dan aksi admin | Selesai |
| Khusus klien | US-K1 | Formulir permintaan servis tanpa login, dengan nomor permintaan | Selesai |
| Khusus klien | US-K2 | Kelola permintaan: daftar, filter, cari, detail, status, metode, catatan, catat manual, kabari pelanggan | Selesai |
| Bonus | US-07–10 | Lihat, tambah, ubah, hapus layanan | Selesai |
| Bonus | US-11 | Kategori dan pencarian layanan (instan) | Selesai |
| Bonus | US-13 | PWA: pasang katalog di layar utama HP, halaman offline | Selesai |
| Bonus | US-14 | AI draf deskripsi layanan, diperiksa admin sebelum disimpan | Selesai |
| Bonus | US-29 | Upload foto layanan dengan validasi file | Selesai |
| Bonus | US-30 | Ringkasan admin | Selesai |
| Tambahan | — | Teks promo WhatsApp otomatis, laporan CSV/PDF | Selesai |

Urutan pengerjaan: Utama → Tambahan → Khusus klien → Bonus. Bonus dikerjakan hanya bila fitur wajib sudah lulus uji online.

### C.3 Fitur yang ditunda

Registrasi pelanggan, integrasi WhatsApp API otomatis, pembayaran online/payment gateway, stok suku cadang, pembukuan, pelacakan teknisi, penjadwalan otomatis, banyak cabang, riwayat servis per pelanggan, dan pelacakan status oleh pelanggan.

### C.4 Batasan sistem

- Sistem tidak menentukan harga dan tidak menjamin jadwal tersedia.
- Permintaan terkirim belum berarti jadwal disetujui; jadwal tetap lewat konfirmasi pemilik.
- Membuka WhatsApp belum berarti pesan terkirim; pelanggan yang menekan Kirim.
- Admin mencatat permintaan dari luar website berdasarkan informasi yang diteruskan pemilik (pemilik bersedia).

## D. Pengalaman pelanggan

Pelanggan membuka katalog tanpa login, memilih layanan, lalu memilih menghubungi via WhatsApp atau mengisi formulir permintaan.

### US-01 Katalog layanan dari database

Sebagai calon pelanggan, saya ingin melihat daftar layanan Berkah Tehnik agar tahu apakah barang saya bisa diservis.

- Katalog terbuka tanpa login dan datanya berasal dari tabel `produk` di Supabase (berisi layanan).
- Tiap kartu menampilkan ikon/foto, nama, kategori, dan keterangan harga.
- Data kosong menampilkan "Belum ada layanan"; query gagal menampilkan pesan gagal memuat, bukan "kosong".
- Beranda juga menampilkan cara kerja, wilayah layanan, alamat, dan nomor kontak.
- Kategori dan pencarian menyaring langsung tanpa muat ulang; URL ikut berubah agar bisa dibagikan.

### US-02 Detail layanan

Sebagai calon pelanggan, saya ingin membaca penjelasan satu layanan agar yakin sebelum menghubungi.

- Membuka /produk/\[id\] menampilkan layanan sesuai ID yang diklik.
- Detail memuat nama, kategori, deskripsi, keterangan harga, garansi, dan metode pelayanan.
- ID yang tidak ada menampilkan halaman tidak ditemukan.
- Ada jalan kembali ke katalog, tombol WhatsApp, dan tombol Ajukan servis.

### US-03 Hubungi via WhatsApp

Sebagai calon pelanggan, saya ingin menekan tombol WhatsApp dan langsung punya pesan berisi layanan yang saya pilih.

- Tautan berbentuk wa.me/6285788586366?text=… dengan teks di-encode.
- Contoh pesan: "Halo Berkah Tehnik, saya ingin memesan Servis AC (harga menyesuaikan kerusakan). Keluhan saya: "
- WhatsApp terbuka di tab baru; pesan tidak terkirim otomatis.

### US-K1 Formulir permintaan servis (penyesuaian 1)

Sebagai pelanggan, saya ingin mengirim permintaan servis lewat website agar keluhan saya tercatat tanpa harus datang langsung.

| Isian | Aturan |
| --- | --- |
| Nama | Wajib, 2–100 karakter, tidak hanya spasi |
| Nomor WhatsApp | Wajib; 08…, 62…, atau +62… dinormalkan menjadi +628… |
| Layanan | Wajib, pilih dari layanan aktif |
| Jenis barang | Wajib |
| Merek/tipe | Opsional |
| Keluhan | Wajib, maksimal 1.000 karakter |
| Metode pelayanan | Wajib: kunjungan teknisi / bawa ke tempat servis / konsultasi dulu |
| Alamat | Wajib bila memilih kunjungan teknisi |

- Formulir terbuka tanpa login, juga dari tombol "Ajukan servis" di detail layanan (layanan terisi otomatis).
- Data valid tersimpan dengan status "Menunggu Konfirmasi", sumber "Website", dan nomor permintaan BT-XXXXXX buatan server.
- Isian salah ditolak di server dengan pesan di bawah kolomnya; isian lain tetap ada.
- Setelah terkirim muncul kartu sukses berisi nomor permintaan (bisa disalin) dan pesan bahwa pemilik akan menghubungi lewat WhatsApp; ada tombol opsional untuk mengirim ringkasan ke WhatsApp toko.
- Pengunjung tidak bisa membaca permintaan apa pun, termasuk miliknya, lewat URL atau request langsung.
- Tombol kirim dinonaktifkan saat menyimpan; kolom jebakan tersembunyi menahan bot.

### Pelanggan yang tidak memakai website

Pelanggan tetap bisa menghubungi lewat WhatsApp, telepon, atau datang langsung. Permintaan dari jalur ini dicatat admin melalui US-K2.

## E. Pengelolaan oleh admin

Admin masuk dengan email dan password, lalu mengelola katalog layanan dan permintaan servis dari HP atau laptop; setiap aksi diperiksa di server.

### US-04 Login dan keluar

Sebagai admin, saya ingin masuk dan keluar dari dashboard agar hanya saya yang bisa mengubah data.

- Email + password benar menuju Ringkasan admin; salah menampilkan pesan tanpa menyebut bagian mana yang salah.
- Sesi tetap ada setelah refresh.
- Keluar meminta konfirmasi, mengakhiri sesi, dan kembali ke halaman login.
- Pendaftaran akun baru dimatikan; satu akun admin dibuat manual di Supabase dan dipakai bersama pengembang dan pemilik.

### US-05 Ganti password

Sebagai admin, saya ingin mengganti password agar akun tetap aman.

- Password baru minimal 8 karakter dan sama dengan konfirmasi.
- Setelah berhasil, logout lalu login dengan password baru berhasil; password lama ditolak.
- Setiap kolom password punya tombol lihat/sembunyikan.

### US-06 Proteksi admin

Sebagai admin, saya ingin halaman dan aksi admin tertutup bagi orang lain.

- Membuka halaman /admin mana pun tanpa login diarahkan ke halaman login (proxy.js).
- Setiap halaman dan Server Action admin memanggil requireAdmin() di server, walaupun tombolnya disembunyikan.

### US-07 s.d. US-10 Kelola layanan

Sebagai admin, saya ingin melihat, menambah, mengubah, dan menonaktifkan layanan agar katalog sesuai kondisi usaha.

- US-07: daftar semua layanan dari database (kartu di HP, tabel di desktop).
- US-08: tambah layanan; nama kosong ditolak; deskripsi bisa dibuat drafnya dengan AI.
- US-09: ubah layanan berdasarkan ID; perubahan tampil di katalog dan detail; foto bisa diunggah.
- US-10: hapus lewat dialog konfirmasi; permintaan lama tetap tersimpan dan menampilkan "(layanan sudah dihapus)".

### US-K2 Kelola permintaan servis (penyesuaian 2)

Sebagai admin, saya ingin melihat dan memperbarui permintaan servis agar perkembangan setiap pekerjaan tercatat.

- Daftar permintaan terbaru di atas, dengan nomor permintaan, nama, nomor WA, layanan, metode, tanggal (WIB), status, dan sumber.
- Filter status dan pencarian (nama, nomor BT-, atau nomor WhatsApp) menyaring langsung tanpa muat ulang; tombol status menampilkan jumlahnya.
- Detail menampilkan semua isian dan tombol "Chat pelanggan" ke wa.me nomor pelanggan.
- Admin bisa mengubah status, metode pelayanan, alamat, dan catatan internal (misalnya jadwal yang disepakati).
- Setelah status disimpan, tombol "Kabari pelanggan via WhatsApp" membuka pesan berisi nomor permintaan, layanan, status, dan catatan.
- Admin bisa menambah permintaan manual dengan sumber WhatsApp / Telepon / Datang langsung; nomor permintaan dibuat otomatis.
- Menu Permintaan menampilkan jumlah permintaan yang masih menunggu.

Status permintaan:

| Status | Artinya |
| --- | --- |
| Menunggu Konfirmasi | Baru masuk, belum dihubungi |
| Dikonfirmasi | Pelanggan sudah dihubungi, kebutuhan jelas |
| Dijadwalkan | Jadwal kunjungan atau penerimaan barang disepakati |
| Dalam Pengerjaan | Barang sedang diperbaiki |
| Selesai | Pekerjaan selesai, pelanggan dikabari |
| Dibatalkan | Batal oleh pelanggan atau pemilik |

### E.1 Fitur pendukung admin

| Fitur | Isi | Acuan |
| --- | --- | --- |
| Ringkasan | Jumlah permintaan per status, selesai bulan ini, jumlah layanan, 5 permintaan menunggu terbaru, tombol cepat | US-30 |
| Laporan | Ringkasan per periode (status, layanan, metode, sumber), unduh CSV untuk Excel, cetak / simpan PDF | Tambahan |
| Teks promo | Teks promo WhatsApp disusun dari deskripsi yang sudah disimpan; bisa diedit, disalin, dibagikan | Sesi 12 (otomasi) |
| AI draf deskripsi | Gemini dipanggil dari server setelah cek admin; draf diperiksa dan diedit sebelum disimpan | US-14, Sesi 12 |
| Upload foto | JPEG/PNG/WebP maks. 3 MB, isi file dicek di server, disimpan di Supabase Storage | US-29, Sesi 11 |
| Notifikasi | Toast berhasil/gagal, dialog konfirmasi hapus dan keluar, tampilan kosong berikon | Kenyamanan |

## F. Data, keamanan, dan kenyamanan

Sistem memakai dua tabel utama, `produk` (berisi layanan) dan `permintaan_servis`: satu layanan bisa dipakai banyak permintaan, dan data pelanggan tidak pernah bisa dibaca publik.

### F.1 Rancangan tabel (ERD ringkas)

Relasi: `produk` 1 — 0..N `permintaan_servis` (lewat `layanan_id`, `on delete set null`). Akun admin ada di `auth.users` milik Supabase Auth; password disimpan dan di-hash oleh Supabase. Foto layanan disimpan di Supabase Storage bucket `layanan`. Skema ada di `docs/schema.sql`, `docs/permintaan-servis.sql`, `docs/kode-permintaan.sql`, dan `docs/storage-foto-layanan.sql`.

| Tabel | Kolom | Tipe / aturan |
| --- | --- | --- |
| produk | id | bigint identity, primary key |
| produk | nama | Teks, wajib |
| produk | harga | Bilangan bulat >= 0; 0 berarti "Harga menyesuaikan kerusakan" |
| produk | deskripsi | Teks |
| produk | foto\_url | Ikon /layanan/\*.svg atau URL foto di bucket `layanan` |
| produk | kategori | AC / Elektronik besar / Elektronik kecil / Lainnya |
| produk | created\_at | timestamptz dari database |
| permintaan\_servis | id | bigint identity, primary key |
| permintaan\_servis | kode | Unik, format BT- + 6 huruf/angka |
| permintaan\_servis | layanan\_id | Foreign key → produk.id (set null jika layanan dihapus) |
| permintaan\_servis | nama, telepon | Teks wajib; telepon disimpan +628… |
| permintaan\_servis | jenis\_barang, merek, keluhan | Teks; merek opsional; keluhan 5–1000 karakter |
| permintaan\_servis | metode | kunjungan / dibawa / konsultasi |
| permintaan\_servis | alamat | Wajib bila metode = kunjungan (check constraint) |
| permintaan\_servis | sumber | website / whatsapp / telepon / datang\_langsung |
| permintaan\_servis | status | menunggu / dikonfirmasi / dijadwalkan / dikerjakan / selesai / dibatalkan |
| permintaan\_servis | catatan\_admin | Teks, hanya admin, maks. 1000 karakter |
| permintaan\_servis | created\_at, updated\_at | timestamptz; updated\_at diperbarui trigger |

Data usaha (nama, alamat, nomor, wilayah) disimpan di `lib/toko.js` seperti template, karena jarang berubah.

### F.2 Siapa boleh apa (RLS dan server)

| Data | Pengunjung | Admin login |
| --- | --- | --- |
| produk (layanan) | Tidak ada akses langsung; katalog dibaca server (hanya baca) | Baca, tambah, ubah, hapus lewat sesi admin |
| permintaan\_servis | Hanya kirim baru (status menunggu, sumber website); tidak bisa membaca | Baca, tambah manual, ubah status/metode/alamat/catatan |
| Foto layanan (Storage) | Lihat lewat URL publik | Unggah, ganti, hapus |
| Laporan CSV | Tidak ada akses | Unduh setelah login |

- proxy.js mengalihkan semua /admin ke login jika belum masuk; setiap halaman dan Server Action admin juga memanggil `requireAdmin()`.
- `SUPABASE_SECRET_KEY` dan `GEMINI_API_KEY` hanya di `.env.local` dan Environment Variables Vercel; tidak di-commit dan tidak masuk kode browser.
- Secret key hanya dipakai server untuk membaca katalog publik. Semua aksi admin dan form pengunjung memakai sesi (publishable key) sehingga RLS tetap berlaku.
- Upload foto: hanya JPEG, PNG, WebP, maksimal 3 MB, isi file dicek di server.
- Laporan CSV mencegah rumus berbahaya di Excel; berkasnya berisi data pelanggan dan hanya untuk admin.
- Nomor dan alamat pelanggan tidak tampil di halaman publik, log, atau pesan error.

### F.3 Kenyamanan pemakaian

- Responsif dan diuji pada lebar 390 px: teks terbaca, tombol mudah ditekan, tanpa gulir horizontal.
- Warna biru tua, turquoise, putih, abu-abu dengan kontras teks yang cukup; aturan tampilan dicatat di DESIGN.md.
- Formulir pendek, kolom wajib ditandai, pesan error memakai bahasa sehari-hari.
- Setiap halaman punya tampilan memuat, kosong, dan gagal.
- Materi (logo, foto, nomor, alamat) dipakai atas izin pemilik.

## G. Pengujian dan kriteria selesai

Sistem diuji black-box di link Vercel, dari HP dan laptop, dengan data uji fiktif; setiap skenario dicatat lulus, gagal, atau belum diuji di PROMPTS.md.

### G.1 Skenario pelanggan

| No | Skenario | Hasil yang diharapkan |
| --- | --- | --- |
| P1 | Buka beranda dan katalog | Layanan aktif dari database tampil, plus alamat dan kontak |
| P2 | Katalog kosong / query gagal | Pesan "belum ada layanan" berbeda dari pesan gagal memuat |
| P3 | Buka dua detail layanan | Isi sesuai ID yang diklik |
| P4 | Buka ID layanan yang tidak ada | Halaman tidak ditemukan |
| P5 | Tekan tombol WhatsApp | wa.me ke 6285788586366 dengan nama layanan di pesan |
| P6 | Kirim formulir lengkap | Tersimpan, status Menunggu Konfirmasi, pesan berhasil tampil |
| P7 | Kirim tanpa nama / nomor / keluhan | Ditolak dengan pesan per kolom |
| P8 | Pilih kunjungan teknisi tanpa alamat | Ditolak: alamat wajib diisi |
| P9 | Nomor 0857… dan +62857… | Keduanya tersimpan sebagai +62857… |
| P10 | Coba baca tabel permintaan sebagai pengunjung | Ditolak (cek di DevTools: tidak ada data, status 401/403 atau array kosong) |
| P11 | Tampilan lebar 390 px | Tanpa gulir horizontal, tombol mudah ditekan |

### G.2 Skenario admin

| No | Skenario | Hasil yang diharapkan |
| --- | --- | --- |
| A1 | Login benar / password salah | Masuk / ditolak dengan pesan |
| A2 | Buka /admin dari jendela privat | Diarahkan ke login |
| A3 | Ganti password lalu login ulang | Password baru diterima, lama ditolak |
| A4 | Tambah, ubah, hapus layanan | Perubahan tampil di katalog setelah refresh |
| A5 | Lihat daftar dan detail permintaan | Data lengkap tampil, terbaru di atas |
| A6 | Ubah status dan metode | Tersimpan dan terlihat setelah refresh |
| A7 | Tambah permintaan manual sumber Telepon | Tampil di daftar dengan sumber Telepon |
| A8 | Aksi tulis setelah logout | Ditolak server |
| A9 | Upload file PDF atau foto > 3 MB | Ditolak dengan pesan |
| A10 | Logout | Kembali ke login, sesi berakhir |

### G.3 Kasus khusus

- **Teknisi tidak tersedia:** permintaan tetap Menunggu Konfirmasi; admin berkoordinasi dengan pemilik, menawarkan waktu lain, lalu mengubah status setelah ada kesepakatan.
- **Metode berubah:** admin mengubah metode di detail permintaan dan mencatat kesepakatan baru di catatan admin.
- **Alamat kosong saat kunjungan:** formulir ditolak dan isian lain tetap ada.
- **Pelanggan mengirim dua kali:** kedua permintaan tercatat; admin menandai salah satunya Dibatalkan.

### G.4 Kriteria selesai

- [ ] Semua US wajib (US-01 s.d. US-10) dan US-K1, US-K2 lulus uji di link Vercel.
- [ ] Halaman dan aksi admin tertutup bagi pengunjung, dibuktikan dengan uji akses langsung.
- [ ] Katalog dari HP ke WhatsApp paling banyak 3 ketukan.
- [ ] Pemilik menyetujui isi katalog, foto, dan nomor yang tampil.
- [ ] Panduan singkat penggunaan admin diserahkan kepada pemilik.
- [ ] Repo GitHub berisi AGENTS.md, DESIGN.md, PROMPTS.md, dan riwayat commit per fitur.

## H. Konfirmasi dan langkah berikutnya

Pemilik menjawab tujuh pertanyaan konfirmasi pada 6 Desember 2026; PRD v2 disahkan pemilik pada 6 Desember 2026.

### H.1 Hasil konfirmasi pemilik

| Pertanyaan | Jawaban pemilik | Dampak ke sistem |
| --- | --- | --- |
| Teks harga di katalog | Tidak tentu, sesuai kerusakan dan layanan | Tanpa angka; teks tetap "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi" |
| Meneruskan info permintaan dari luar website | Memungkinkan | Fitur catat manual di US-K2 dipertahankan |
| Alur formulir → admin → pemilik → pelanggan | Setuju | Alur US-K1 dan US-K2 dipakai |
| Yang menghubungi pelanggan | Pemilik | Pesan sukses formulir menyebut pemilik akan menghubungi |
| Logo, foto, nomor, alamat di website | Boleh | Materi usaha bisa dipakai |
| Lama garansi | Sesuai kerusakan | Detail layanan hanya menulis "Garansi sesuai jenis kerusakan" |
| Akses dashboard pemilik | Login sebagai admin | Pemilik dan pengembang memakai satu akun admin yang sama |

Akun admin: satu akun dipakai bersama oleh pengembang dan pemilik agar tidak membingungkan (keputusan pemilik, 6 Desember 2026). Bila password diganti lewat US-05, password baru langsung diberitahukan ke pemilik secara pribadi, tidak lewat grup atau screenshot.

### H.2 Pembagian peran

| Pihak | Tanggung jawab |
| --- | --- |
| Pengembang + admin | Membangun, menguji, mengelola sistem, mencatat permintaan dari pemilik |
| Pemilik Berkah Tehnik | Mengesahkan kebutuhan, menghubungi pelanggan, memeriksa barang, menentukan harga, jadwal, dan teknisi |
| Pelanggan | Memberi informasi barang, keluhan, dan kebutuhan servis |
| Mentor | Kak Husni meninjau kebutuhan, Kak Andi meninjau teknis |

### H.3 Task list

Satu user story per putaran: prompt → uji → catat PROMPTS.md → commit → push → cek link Vercel.

1. Selesai: PRD v2 disahkan pemilik, 6 Desember 2026.
2. Selesai: AGENTS.md, DESIGN.md, identitas toko, dan 9 layanan awal.
3. Selesai: US-01 s.d. US-06 (fitur wajib).
4. Selesai: US-K1 dan US-K2 (fitur khusus klien), termasuk nomor permintaan dan kabar status.
5. Selesai: US-07 s.d. US-10, US-11, US-13, US-14, US-29, US-30, teks promo, laporan.
6. Selesai: desain beranda dan admin baru, notifikasi, code review lewat pull request per fitur.
7. Berjalan: UAT bersama pemilik dan 5 pengguna, 12–13 Desember 2026 (dokumen UAT terpisah).
8. Berikutnya: perbaiki temuan UAT, uji ulang, changelog, video demo, dan panduan admin untuk pemilik.
