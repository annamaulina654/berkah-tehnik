# PRD Berkah Tehnik v2 — Katalog Layanan Servis

Dec 6, 2026 · @zzz

Berkah Tehnik dibangun di atas template Katalog UMKM CHAT Online: **produk** pada template menjadi **layanan servis**, lalu ditambah dua penyesuaian ringan khusus klien, yaitu formulir permintaan servis dan pengelolaan permintaan.

| Komponen | Keputusan |
| --- | --- |
| Nama sistem | Katalog Layanan Servis Berkah Tehnik (web, responsif, bisa dipasang sebagai PWA) |
| Pengguna | Pelanggan (tanpa login) dan admin (pengembang dan pemilik) |
| Fitur wajib program | Katalog layanan, detail layanan, pesan via WhatsApp, login/keluar, ganti password, proteksi admin, kelola layanan |
| Penyesuaian khusus klien (maks. 2) | K1 Formulir permintaan servis · K2 Pengelolaan permintaan dan status |
| Fitur bonus | Kategori + pencarian, upload foto layanan, AI draf deskripsi, PWA |
| Stack | Next.js, Supabase (database, Auth, Storage, RLS), Vercel, GitHub |
| Harga | Tidak ada angka harga; setiap layanan menampilkan "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi" |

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

| Tingkat | Kode | Fitur | Keterangan |
| --- | --- | --- | --- |
| Utama | US-01 | Katalog layanan dari database | Wajib |
| Utama | US-02 | Detail layanan | Wajib |
| Utama | US-03 | Hubungi via WhatsApp dengan pesan terisi | Wajib |
| Tambahan | US-04 | Login dan keluar admin | Wajib |
| Tambahan | US-05 | Ganti password admin | Wajib |
| Tambahan | US-06 | Proteksi halaman dan aksi admin | Wajib |
| Tambahan | US-07–10 | Lihat, tambah, ubah, hapus/nonaktifkan layanan | Wajib |
| Khusus klien | US-K1 | Formulir permintaan servis tanpa login | Penyesuaian 1 |
| Khusus klien | US-K2 | Kelola permintaan: daftar, detail, status, metode, catat manual | Penyesuaian 2 |
| Bonus | US-B1 | Kategori dan pencarian layanan | Sesi 11 |
| Bonus | US-B2 | Upload foto layanan dengan validasi file | Sesi 11 |
| Bonus | US-B3 | AI draf deskripsi layanan, diperiksa admin sebelum disimpan | Sesi 12 |
| Bonus | US-B4 | PWA: pasang katalog di layar utama HP | Sesi 12 |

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

- [ ] Katalog terbuka tanpa login dan datanya berasal dari tabel layanan di Supabase.
- [ ] Tiap kartu menampilkan foto/ikon, nama, kategori, dan keterangan harga.
- [ ] Hanya layanan berstatus aktif yang tampil.
- [ ] Data kosong menampilkan "Belum ada layanan"; query gagal menampilkan pesan gagal memuat, bukan "kosong".
- [ ] Beranda juga menampilkan alamat, wilayah layanan, dan nomor kontak.

### US-02 Detail layanan

Sebagai calon pelanggan, saya ingin membaca penjelasan satu layanan agar yakin sebelum menghubungi.

- [ ] Membuka /layanan/\[id\] menampilkan layanan sesuai ID yang diklik.
- [ ] Detail memuat nama, kategori, deskripsi, keterangan harga, dan metode pelayanan yang tersedia.
- [ ] ID tidak ada atau layanan nonaktif menampilkan halaman tidak ditemukan.
- [ ] Ada jalan kembali ke katalog.

### US-03 Hubungi via WhatsApp

Sebagai calon pelanggan, saya ingin menekan tombol WhatsApp dan langsung punya pesan berisi layanan yang saya pilih.

- [ ] Tautan berbentuk wa.me/6285788586366?text=… dengan teks di-encode.
- [ ] Contoh pesan: "Halo Berkah Tehnik, saya ingin bertanya tentang Servis Kulkas. Keluhan: …"
- [ ] WhatsApp terbuka di tab baru; pesan tidak terkirim otomatis.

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

- [ ] Formulir terbuka tanpa login, juga dari tombol "Ajukan servis" di detail layanan (layanan terisi otomatis).
- [ ] Data valid tersimpan dengan status "Menunggu Konfirmasi" dan sumber "Website".
- [ ] Isian salah ditolak di server dengan pesan yang jelas; isian lain tetap ada.
- [ ] Setelah terkirim muncul pesan: permintaan diterima dan pemilik Berkah Tehnik akan menghubungi via WhatsApp untuk konfirmasi jadwal.
- [ ] Pengunjung tidak bisa membaca permintaan apa pun, termasuk miliknya, lewat URL atau request langsung.
- [ ] Tombol kirim dinonaktifkan saat menyimpan untuk mencegah kiriman ganda.

### Pelanggan yang tidak memakai website

Pelanggan tetap bisa menghubungi lewat WhatsApp, telepon, atau datang langsung. Permintaan dari jalur ini dicatat admin melalui US-K2.

## E. Pengelolaan oleh admin

Admin masuk dengan email dan password, lalu mengelola katalog layanan dan permintaan servis dari HP atau laptop; setiap aksi diperiksa di server.

### US-04 Login dan keluar

Sebagai admin, saya ingin masuk dan keluar dari dashboard agar hanya saya yang bisa mengubah data.

- [ ] Email + password benar menuju /admin; salah menampilkan pesan tanpa menyebut bagian mana yang salah.
- [ ] Sesi tetap ada setelah refresh.
- [ ] Keluar mengakhiri sesi dan kembali ke halaman login.
- [ ] Pendaftaran akun baru dimatikan; satu akun admin dibuat manual di Supabase dan dipakai bersama pengembang dan pemilik.

### US-05 Ganti password

Sebagai admin, saya ingin mengganti password agar akun tetap aman.

- [ ] Password baru minimal 8 karakter dan sama dengan konfirmasi.
- [ ] Setelah berhasil, logout lalu login dengan password baru berhasil; password lama ditolak.

### US-06 Proteksi admin

Sebagai admin, saya ingin halaman dan aksi admin tertutup bagi orang lain.

- [ ] Membuka /admin tanpa login diarahkan ke halaman login.
- [ ] Request ubah data tanpa sesi ditolak server, walaupun tombolnya disembunyikan.

### US-07 s.d. US-10 Kelola layanan

Sebagai admin, saya ingin melihat, menambah, mengubah, dan menonaktifkan layanan agar katalog sesuai kondisi usaha.

- [ ] US-07: daftar semua layanan, aktif dan nonaktif.
- [ ] US-08: tambah layanan; nama kosong ditolak.
- [ ] US-09: ubah layanan berdasarkan ID; perubahan tampil di katalog dan detail setelah refresh.
- [ ] US-10: nonaktifkan atau hapus dengan konfirmasi; layanan yang sudah dipakai permintaan cukup dinonaktifkan.

### US-K2 Kelola permintaan servis (penyesuaian 2)

Sebagai admin, saya ingin melihat dan memperbarui permintaan servis agar perkembangan setiap pekerjaan tercatat.

- [ ] Daftar permintaan terbaru di atas, dengan nama, nomor WA, layanan, metode, tanggal, status, dan sumber.
- [ ] Filter per status; permintaan "Menunggu Konfirmasi" mudah dibedakan.
- [ ] Detail menampilkan semua isian dan tombol "Chat pelanggan" ke wa.me nomor pelanggan, dipakai pemilik untuk menghubungi; bila pemilik belum membuka dashboard, pengembang meneruskan permintaan baru kepadanya.
- [ ] Admin bisa mengubah status, metode pelayanan, dan catatan internal (misalnya jadwal yang disepakati).
- [ ] Status "Dijadwalkan" hanya dipilih setelah ada konfirmasi jadwal dari pemilik.
- [ ] Admin bisa menambah permintaan manual dengan sumber WhatsApp / Telepon / Datang langsung.

Status permintaan:

| Status | Artinya |
| --- | --- |
| Menunggu Konfirmasi | Baru masuk, belum dihubungi |
| Dikonfirmasi | Pelanggan sudah dihubungi, kebutuhan jelas |
| Dijadwalkan | Jadwal kunjungan atau penerimaan barang disepakati |
| Dalam Pengerjaan | Barang sedang diperbaiki |
| Selesai | Pekerjaan selesai, pelanggan dikabari |
| Dibatalkan | Batal oleh pelanggan atau pemilik |

## F. Data, keamanan, dan kenyamanan

Sistem memakai dua tabel utama, `layanan` dan `permintaan_servis`: satu layanan bisa dipakai banyak permintaan, dan data pelanggan tidak pernah bisa dibaca publik.

### F.1 Rancangan tabel (ERD ringkas)

Relasi: `layanan` 1 — 0..N `permintaan_servis` (lewat `layanan_id`). Akun admin ada di `auth.users` milik Supabase Auth; password disimpan dan di-hash oleh Supabase.

| Tabel | Kolom | Tipe / aturan |
| --- | --- | --- |
| layanan | id | UUID, primary key |
| layanan | nama | Teks, wajib, 1–100 karakter |
| layanan | kategori | AC / Elektronik besar / Elektronik kecil / Lainnya |
| layanan | deskripsi | Teks |
| layanan | keterangan\_harga | Teks, default "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi" |
| layanan | metode\_tersedia | Daftar metode yang biasa dipakai |
| layanan | foto\_url | Teks, opsional (Supabase Storage) |
| layanan | aktif | Boolean, default true |
| layanan | created\_at, updated\_at | timestamptz dari database |
| permintaan\_servis | id | UUID, primary key |
| permintaan\_servis | layanan\_id | Foreign key → layanan.id |
| permintaan\_servis | nama, telepon | Teks wajib; telepon disimpan +628… |
| permintaan\_servis | jenis\_barang, merek, keluhan | Teks; merek opsional |
| permintaan\_servis | metode | kunjungan / dibawa / konsultasi |
| permintaan\_servis | alamat | Wajib bila metode = kunjungan (check constraint) |
| permintaan\_servis | sumber | website / whatsapp / telepon / datang\_langsung |
| permintaan\_servis | status | 6 status di US-K2, default Menunggu Konfirmasi |
| permintaan\_servis | catatan\_admin | Teks, hanya admin |
| permintaan\_servis | created\_at, updated\_at | timestamptz dari database |

Data usaha (nama, alamat, nomor, wilayah) disimpan di `lib/toko.js` seperti template, karena jarang berubah.

### F.2 Siapa boleh apa (RLS dan server)

| Data | Pengunjung | Admin login |
| --- | --- | --- |
| layanan aktif | Baca | Baca, tambah, ubah, nonaktifkan |
| layanan nonaktif | Ditolak | Baca, ubah |
| permintaan\_servis | Hanya kirim baru (status dan sumber dipaksa server) | Baca, tambah manual, ubah status/metode/catatan |
| Foto layanan (Storage) | Baca | Unggah dan hapus |

- Setiap Server Action admin memanggil `requireAdmin()` sebelum menulis data.
- `SUPABASE_SECRET_KEY` hanya di `.env.local` dan Environment Variables Vercel; tidak di-commit, tidak masuk kode browser, prompt, atau screenshot.
- Jika server memakai secret key, RLS dilewati; karena itu validasi dan pemeriksaan admin di server wajib, dan RLS tetap diaktifkan sebagai lapis kedua.
- Upload foto: hanya JPG, PNG, WEBP, maksimal 2 MB (perlu konfirmasi saat Sesi 11), diperiksa di server.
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
| P4 | Buka ID tidak ada atau layanan nonaktif | Halaman tidak ditemukan |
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
| A4 | Tambah, ubah, nonaktifkan layanan | Perubahan tampil di katalog setelah refresh |
| A5 | Lihat daftar dan detail permintaan | Data lengkap tampil, terbaru di atas |
| A6 | Ubah status dan metode | Tersimpan dan terlihat setelah refresh |
| A7 | Tambah permintaan manual sumber Telepon | Tampil di daftar dengan sumber Telepon |
| A8 | Aksi tulis setelah logout | Ditolak server |
| A9 | Upload file PDF atau foto > 2 MB | Ditolak dengan pesan |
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
2. Perbarui AGENTS.md (stack, aturan keamanan, "produk" = layanan) dan DESIGN.md (warna Berkah Tehnik).
3. Ubah identitas toko di `lib/toko.js`: nama, alamat, nomor 6285788586366.
4. Migrasi tabel produk menjadi `layanan` + isi 9 layanan awal; aktifkan RLS.
5. US-01 s.d. US-03: katalog, detail, tombol WhatsApp dengan pesan layanan.
6. US-04 s.d. US-06: login/keluar, ganti password, proteksi admin.
7. US-07 s.d. US-10: kelola layanan.
8. US-K1: tabel `permintaan_servis`, RLS kirim-saja, formulir dan validasi server.
9. US-K2: daftar, detail, status, metode, catatan, tambah manual.
10. Bonus bila waktu cukup: kategori + pencarian, upload foto, AI draf deskripsi, PWA.
11. Uji semua skenario G.1–G.3 di HP dan laptop; perbaiki yang gagal.
12. Code review lewat pull request per fitur; serahkan panduan admin ke pemilik.
