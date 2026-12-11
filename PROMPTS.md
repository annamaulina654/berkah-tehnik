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

**Prompt:** (disusun dengan bantuan Claude)
Konteks: Baca AGENTS.md (termasuk Konteks Berkah Tehnik), DESIGN.md,
docs/user-stories.md bagian US-02, dan docs/PRD.md bagian US-02. Periksa
app/produk/[id]/page.jsx, koneksi Supabase server yang dibuat di US-01,
dan components/KartuProduk.jsx untuk cara menampilkan harga.

Tugas: kerjakan US-02, halaman detail satu layanan.
1. Ambil id dengan const { id } = await params, lalu ambil satu baris
   tabel produk berdasarkan id di sisi server, memakai koneksi yang sudah ada.
2. Tampilkan foto, kategori, nama, label harga (aturan sama dengan kartu:
   harga > 0 "Mulai Rp...", harga 0 "Harga menyesuaikan kerusakan, dicek
   dulu oleh teknisi"), dan deskripsi.
3. Di bawah deskripsi tambahkan dua baris keterangan tetap:
   "Garansi sesuai jenis kerusakan" dan
   "Metode: teknisi datang ke lokasi, barang dibawa ke tempat servis,
   atau konsultasi dulu sesuai kesepakatan".
4. Tambahkan tautan "Kembali ke daftar layanan" ke halaman utama.
5. Jika id tidak valid atau layanan tidak ada, panggil notFound().
   Jika query gagal karena error lain, tampilkan pesan gagal memuat yang
   jelas; jangan disamakan dengan tidak ditemukan.
6. Jika label harga dipakai di dua tempat, boleh dipindah ke satu komponen
   kecil agar tidak ditulis dua kali.
7. Hapus CatatanBelumAktif dari halaman ini, KECUALI yang terkait tombol
   WhatsApp (itu US-03, jangan dikerjakan sekarang).

Batas: jangan ubah halaman admin, warna, RLS, atau docs/schema.sql.
Jangan memasang paket baru. Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji: buka dua layanan
berbeda dari katalog, lalu buka /produk/999999 (harus tidak ditemukan).

**Hasil:** Halaman detail menampilkan ikon, kategori, nama, label harga,
deskripsi, keterangan garansi dan metode, serta tautan kembali.
Detail berganti sesuai layanan yang diklik. /produk/999999 menampilkan
halaman tidak ditemukan.

**Perbaikan:** Tidak ada.

## US-03 Pesan via WhatsApp

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md (termasuk Konteks Berkah Tehnik), DESIGN.md,
docs/user-stories.md bagian US-03, dan docs/rancangan-teknis.md bagian
WhatsApp. Periksa components/TombolWhatsApp.jsx, app/produk/[id]/page.jsx,
lib/toko.js, dan lib/format.js.

Tugas: kerjakan US-03, tombol WhatsApp di halaman detail layanan.
1. Ubah TombolWhatsApp menjadi tautan (bukan button) ke
   https://wa.me/<toko.nomorWhatsApp>?text=<pesan>, dengan pesan
   di-encode memakai encodeURIComponent.
2. Isi pesan:
   - Jika harga > 0:
     "Halo Berkah Tehnik, saya ingin memesan <nama layanan>
     (mulai <harga format rupiah>). Keluhan saya: "
   - Jika harga 0:
     "Halo Berkah Tehnik, saya ingin memesan <nama layanan>
     (harga menyesuaikan kerusakan). Keluhan saya: "
3. Teks tombol: "Pesan via WhatsApp". Warna tombol hijau WhatsApp #25D366
   dengan teks putih tebal; boleh ditambah ikon WhatsApp sederhana dari SVG
   inline, tanpa paket baru.
4. Buka di tab baru dengan target="_blank" dan rel="noopener noreferrer".
5. Hapus CatatanBelumAktif terkait WhatsApp dari app/produk/[id]/page.jsx.
   Jika CatatanBelumAktif tidak dipakai lagi di file itu, hapus juga import-nya.

Batas: hanya ubah components/TombolWhatsApp.jsx dan app/produk/[id]/page.jsx.
Jangan mengirim pesan otomatis. Jangan memasang paket baru. Jangan
menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji: buka detail Servis AC,
tekan tombol, pastikan WhatsApp terbuka ke nomor 6285788586366 dengan
pesan berisi "Servis AC" dan keterangan harganya. Ulangi untuk satu
layanan lain.
```

**Hasil:** Tombol "Pesan via WhatsApp" berwarna hijau di halaman detail
membuka WhatsApp ke nomor 6285788586366 di tab baru. Pesan sudah terisi
nama layanan dan keterangan harga, contoh: "Halo Berkah Tehnik, saya ingin
memesan Servis AC (harga menyesuaikan kerusakan). Keluhan saya: ".
Diuji pada Servis AC dan Servis Kulkas di laptop dan HP.

**Perbaikan:** Tidak ada.

## US-04 Login admin

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, DESIGN.md, docs/user-stories.md bagian US-04, dan
docs/rancangan-teknis.md bagian "Dua jenis koneksi Supabase". Periksa
app/admin/login/page.jsx, components/NavAdmin.jsx, components/Input.jsx,
components/Tombol.jsx, dan lib/supabase/server.js.

Tugas: kerjakan US-04, login dan keluar admin.
1. Buat koneksi sesi admin di lib/supabase/sesi.js memakai createServerClient
   dari @supabase/ssr, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, dan cookies()
   dari next/headers. Jangan memakai SUPABASE_SECRET_KEY untuk login.
2. Buat app/admin/actions.js dengan Server Action:
   - masuk: login dengan email dan password lewat Supabase Auth
     (signInWithPassword). Berhasil -> redirect ke /admin. Gagal -> kembalikan
     pesan "Email atau password salah." tanpa menyebut bagian mana yang salah.
   - keluar: signOut lalu redirect ke /admin/login.
3. Hubungkan form di app/admin/login/page.jsx ke aksi masuk. Tampilkan pesan
   gagal di atas tombol, tombol menampilkan "Memproses..." dan tidak bisa
   diklik dua kali saat mengirim. Jika perlu komponen client untuk form,
   buat file terpisah; Supabase tetap hanya dipanggil di server.
4. Ubah tombol Keluar di components/NavAdmin.jsx menjadi form yang memanggil
   aksi keluar. Ganti teks menu "Produk" menjadi "Layanan".
5. Hapus CatatanBelumAktif dari halaman login.

Batas: jangan mengerjakan proteksi halaman (US-06) atau ganti password
(US-05). Jangan menulis email atau password di kode. Jangan mengubah RLS,
docs/schema.sql, atau halaman pengunjung. Jangan memasang paket baru.
Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji: login dengan password
salah (muncul pesan), login dengan akun benar (masuk ke /admin), refresh
halaman (tetap masuk), lalu tekan Keluar (kembali ke /admin/login).
```

**Hasil:** Login memakai Supabase Auth lewat Server Action di
app/admin/actions.js dengan koneksi sesi (publishable key + cookie).
Password salah menampilkan "Email atau password salah." Login benar
masuk ke /admin, sesi tetap ada setelah refresh, dan tombol Keluar
mengembalikan ke /admin/login. Menu admin "Produk" diganti "Layanan".
Halaman /admin masih menampilkan data contoh dan belum terlindungi
(dikerjakan di US-06 dan US-07).

**Perbaikan:** Tidak ada.

## US-05 Ganti password

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, docs/user-stories.md bagian US-05, dan
docs/rancangan-teknis.md. Periksa app/admin/password/page.jsx,
app/admin/actions.js (aksi masuk dan keluar sudah ada), dan
lib/supabase/sesi.js. Ikuti pola form login: komponen client terpisah,
useActionState, tombol "Memproses..." saat mengirim.

Tugas: kerjakan US-05, ganti password admin yang sedang login.
1. Buat helper requireAdmin() di lib/supabase/admin.js: memakai
   buatSupabaseSesi(), memanggil auth.getUser(), dan jika tidak ada user
   langsung redirect ke /admin/login. Jika ada, kembalikan { supabase, user }.
   Helper ini akan dipakai ulang di US-06 dan fitur admin berikutnya.
2. Di app/admin/actions.js tambahkan Server Action gantiPassword:
   - Panggil requireAdmin() lebih dulu.
   - Validasi di server: password baru minimal 8 karakter dan sama dengan
     konfirmasi. Jika tidak, kembalikan pesan error yang jelas.
   - Ganti dengan supabase.auth.updateUser({ password }).
   - Jika Supabase menolak (misalnya password terlalu lemah atau sama dengan
     yang lama), tampilkan pesan yang mudah dipahami tanpa membocorkan detail
     teknis.
   - Jika berhasil, kembalikan pesan "Password berhasil diganti." dan
     kosongkan isian.
3. Hubungkan form di app/admin/password/page.jsx ke aksi itu. Pesan berhasil
   berwarna hijau, pesan error berwarna bahaya.
4. Hapus CatatanBelumAktif dari halaman ini.

Batas: jangan membuat proxy.js atau proteksi halaman lain (itu US-06).
Jangan mencatat password di console atau log. Jangan mengubah aksi masuk
dan keluar. Jangan memasang paket baru. Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji: password 5 karakter
(ditolak), konfirmasi berbeda (ditolak), password valid (berhasil), lalu
Keluar dan login dengan password baru (berhasil) dan password lama (ditolak).
```

**Hasil:** Form /admin/password mengganti password admin yang sedang
login lewat Server Action gantiPassword dengan supabase.auth.updateUser.
Helper requireAdmin() dibuat di lib/supabase/admin.js untuk dipakai ulang.
Pengujian lulus: password 5 karakter ditolak, konfirmasi berbeda ditolak,
password valid menampilkan "Password berhasil diganti.", setelah keluar
password lama ditolak dan password baru berhasil login.

**Perbaikan:** Tidak ada perubahan kode. Saat pengujian sempat muncul
error server (lihat bagian Debugging: crash Node.js saat membaca CSS).

## US-06 Proteksi halaman admin

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md (bagian Aturan keamanan dan Catatan Next.js 16),
docs/user-stories.md bagian US-06, docs/rancangan-teknis.md, dan
docs/checklist-keamanan.md. Periksa lib/supabase/sesi.js,
lib/supabase/admin.js (requireAdmin sudah ada), app/admin/actions.js,
dan semua halaman di app/admin/.

Tugas: kerjakan US-06, proteksi semua halaman dan aksi admin.
1. Buat proxy.js di root proyek (Next.js 16, pengganti middleware.js).
   - Berlaku untuk /admin dan semua turunannya.
   - Buat client Supabase dengan createServerClient (@supabase/ssr),
     SUPABASE_URL, dan SUPABASE_PUBLISHABLE_KEY, yang membaca cookie dari
     request dan menulis cookie yang diperbarui ke response.
   - Periksa user dengan auth.getUser().
   - Belum login dan membuka /admin selain /admin/login -> redirect ke
     /admin/login.
   - Sudah login dan membuka /admin/login -> redirect ke /admin.
2. Lapisan kedua: panggil requireAdmin() di awal setiap halaman admin
   (kecuali /admin/login), yaitu app/admin/page.jsx, app/admin/password,
   app/admin/produk/baru, dan app/admin/produk/[id]/ubah.
3. Pastikan setiap Server Action yang mengubah data di app/admin/actions.js
   memanggil requireAdmin() di awal (gantiPassword sudah; aksi masuk dan
   keluar tidak perlu).
4. Hapus bagian "belum terlindungi" dari CatatanBelumAktif di
   app/admin/page.jsx. Keterangan data contoh untuk US-07 tetap dibiarkan.

Batas: jangan mengubah tampilan, isi tabel admin, atau halaman pengunjung.
Jangan mengubah RLS atau docs/schema.sql. Jangan memasang paket baru.
Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji di jendela incognito
(belum login): buka /admin, /admin/password, /admin/produk/baru, dan
/admin/produk/1/ubah, semuanya harus dialihkan ke /admin/login. Setelah
login semua bisa dibuka, dan membuka /admin/login dialihkan ke /admin.
Halaman pengunjung (/ dan /produk/[id]) tetap bisa dibuka tanpa login.
```

**Hasil:** proxy.js di root proyek memeriksa sesi untuk semua rute
/admin. Proteksi dibuat dua lapis: proxy.js dan requireAdmin() di setiap
halaman admin serta di setiap Server Action yang mengubah data.
Pengujian di jendela incognito lulus: /admin, /admin/password,
/admin/produk/baru, dan /admin/produk/1/ubah dialihkan ke /admin/login
saat belum login. Setelah login semua halaman bisa dibuka, dan
/admin/login dialihkan ke /admin. Katalog dan detail layanan tetap bisa
dibuka tanpa login. Setelah Keluar, /admin kembali dialihkan ke login.
Pengujian diulang di link Vercel dengan hasil yang sama.

**Perbaikan:** Tidak ada.

## Debugging dan fitur bonus

Tambahkan bagian baru untuk setiap error yang kamu perbaiki atau fitur bonus yang kamu kerjakan.

## US-K1 Formulir permintaan servis (khusus klien)

**Persiapan database (tanpa prompt):** Tabel permintaan_servis dibuat
lewat Supabase SQL Editor dengan docs/permintaan-servis.sql (disusun
dengan bantuan Claude). RLS: pengunjung hanya boleh mengirim permintaan
baru (status "menunggu", sumber "website") dan tidak boleh membaca data;
admin yang login boleh membaca dan mengelola. Alamat wajib untuk metode
kunjungan, dicek juga oleh database.

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, DESIGN.md, dan docs/PRD.md bagian US-K1 dan F.
Tabel public.permintaan_servis sudah dibuat dengan
docs/permintaan-servis.sql (baca file itu untuk kolom, aturan, dan RLS).
Pengunjung hanya boleh INSERT dengan sumber 'website', status 'menunggu',
dan tanpa catatan_admin; pengunjung tidak boleh SELECT.
Periksa lib/supabase/server.js, lib/supabase/sesi.js, app/produk/[id]/page.jsx,
components/Input.jsx, components/Tombol.jsx, dan pola form login/password.

Tugas: kerjakan US-K1, formulir permintaan servis tanpa login.
1. Buat halaman /ajukan (app/ajukan/page.jsx) dengan judul
   "Ajukan Permintaan Servis". Daftar layanan untuk dropdown diambil di
   server dari tabel produk memakai buatSupabaseServer() (hanya baca).
   Jika ada query ?layanan=<id> yang valid, layanan itu terpilih otomatis.
2. Isian form (label di atas kolom, tanda * untuk wajib):
   - Nama* (2-100 karakter)
   - Nomor WhatsApp* (contoh 0857xxxx)
   - Layanan* (dropdown)
   - Jenis barang* (contoh: AC 1 PK, kulkas 2 pintu)
   - Merek/tipe (opsional)
   - Keluhan* (5-1000 karakter, textarea)
   - Metode pelayanan* (pilihan radio): Teknisi datang ke lokasi
     (kunjungan) / Barang dibawa ke tempat servis (dibawa) /
     Konsultasi dulu (konsultasi)
   - Alamat (wajib jika memilih kunjungan, maks. 300 karakter)
   - Tambahkan satu kolom jebakan tersembunyi bernama "website" untuk
     menahan bot; jika terisi, anggap berhasil tetapi jangan simpan.
3. Server Action kirimPermintaan di app/ajukan/actions.js:
   - Validasi semua isian di server sesuai aturan di atas dan di SQL.
   - Normalisasi nomor: buang spasi, tanda hubung, dan titik; awalan 08
     atau 628 menjadi +628; hasil harus cocok ^\+62[0-9]{8,13}$.
   - Simpan dengan buatSupabaseSesi() (kunci publishable, pengunjung
     tanpa login), BUKAN buatSupabaseServer(). Kirim sumber 'website' dan
     status 'menunggu'. Insert TANPA .select() karena pengunjung tidak
     boleh membaca tabel.
   - Gagal validasi: kembalikan pesan per kolom, isian lain tetap ada.
   - Gagal simpan: pesan "Permintaan gagal dikirim. Coba lagi atau hubungi
     kami lewat WhatsApp." dan isian tetap ada.
   - Berhasil: tampilkan "Permintaan diterima. Pemilik Berkah Tehnik akan
     menghubungi Anda lewat WhatsApp untuk konfirmasi jadwal." dan
     kosongkan form.
4. Tombol kirim menampilkan "Mengirim..." dan tidak bisa diklik dua kali.
5. Di app/produk/[id]/page.jsx tambahkan tombol "Ajukan servis" (warna
   utama) di samping tombol WhatsApp, menuju /ajukan?layanan=<id>.
6. Di beranda (app/page.jsx) tambahkan tautan atau tombol "Ajukan servis"
   di bagian atas dekat tagline.

Batas: jangan mengubah tabel, RLS, docs/schema.sql, atau
docs/permintaan-servis.sql, dan jangan menjalankan SQL. Jangan
mengerjakan halaman admin permintaan (itu US-K2). Jangan memasang
paket baru. Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah dan cara uji: kirim lengkap
(muncul pesan berhasil dan baris baru ada di Table Editor), kosongkan
nama, nomor tidak valid, pilih kunjungan tanpa alamat, dan buka dari
detail layanan (layanan terpilih otomatis).
```

**Hasil:** Halaman /ajukan menampilkan formulir permintaan servis tanpa
login. Tombol "Ajukan servis" di detail layanan membuka form dengan
layanan terpilih otomatis, dan beranda punya tombol "Ajukan servis".
Permintaan lengkap tersimpan di tabel permintaan_servis dengan status
"menunggu" dan nomor berformat +628..., lalu muncul pesan bahwa pemilik
akan menghubungi lewat WhatsApp. Pengujian lulus: nama kosong ditolak,
nomor tidak valid ditolak, metode kunjungan tanpa alamat ditolak, dan
isian lain tetap ada saat gagal. Diuji juga di jendela incognito.
Baris data uji dihapus setelah pengujian.

**Perbaikan:** Tidak ada.

## US-K2 Kelola permintaan servis (khusus klien)

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, DESIGN.md, docs/PRD.md bagian US-K2, dan
docs/permintaan-servis.sql (kolom, nilai status/metode/sumber, dan RLS:
hanya admin login yang boleh membaca dan mengubah). Periksa
app/ajukan/actions.js (validasi dan normalkanNomor), lib/supabase/sesi.js,
lib/supabase/admin.js (requireAdmin), components/NavAdmin.jsx, dan pola
form yang sudah ada (useActionState, tombol "Memproses...").

Tugas: kerjakan US-K2, pengelolaan permintaan servis oleh admin.
1. Pindahkan normalkanNomor dan validasi isian permintaan dari
   app/ajukan/actions.js ke lib/permintaan.js agar bisa dipakai ulang.
   Simpan juga di sana daftar label:
   - status: menunggu="Menunggu Konfirmasi", dikonfirmasi="Dikonfirmasi",
     dijadwalkan="Dijadwalkan", dikerjakan="Dalam Pengerjaan",
     selesai="Selesai", dibatalkan="Dibatalkan"
   - metode: kunjungan="Teknisi datang", dibawa="Dibawa ke tempat servis",
     konsultasi="Konsultasi dulu"
   - sumber: website="Website", whatsapp="WhatsApp", telepon="Telepon",
     datang_langsung="Datang langsung"
   Perilaku form /ajukan tidak boleh berubah.
2. Semua akses tabel permintaan_servis di halaman admin memakai koneksi
   dari requireAdmin() (sesi admin), BUKAN buatSupabaseServer().
   Setiap halaman dan Server Action admin memanggil requireAdmin() di awal.
3. Halaman /admin/permintaan: daftar permintaan terbaru di atas, berisi
   tanggal masuk, nama, nomor, nama layanan (gabung dengan tabel produk),
   metode, sumber, dan label status berwarna (menunggu kuning,
   dikonfirmasi biru, dijadwalkan turquoise, dikerjakan ungu, selesai
   hijau, dibatalkan abu-abu). Filter status lewat ?status=. Tampilkan
   pesan jika kosong atau gagal dimuat. Di HP tampil sebagai kartu, bukan
   tabel yang terpotong.
4. Halaman /admin/permintaan/[id]: semua isian permintaan, tombol
   "Chat pelanggan" ke https://wa.me/<nomor tanpa tanda +> di tab baru,
   dan form untuk mengubah status, metode, alamat, dan catatan admin
   (misalnya jadwal yang disepakati). Server Action ubahPermintaan
   memvalidasi nilai status dan metode, alamat wajib jika metode
   kunjungan, catatan maks. 1000 karakter. Tampilkan pesan berhasil atau
   gagal. Id tidak ada -> notFound().
5. Halaman /admin/permintaan/baru: admin mencatat permintaan dari luar
   website. Isian sama dengan form /ajukan ditambah pilihan sumber
   (WhatsApp, Telepon, Datang langsung). Status awal "menunggu".
   Server Action tambahPermintaanManual memakai validasi dari
   lib/permintaan.js. Berhasil -> redirect ke detail permintaan baru.
6. NavAdmin: tambahkan menu "Permintaan" paling kiri menuju
   /admin/permintaan. Di halaman daftar ada tombol "Catat permintaan".
7. Setelah tambah atau ubah, panggil revalidatePath untuk daftar dan detail.

Batas: jangan mengubah tabel, RLS, atau file SQL, dan jangan menjalankan
SQL. Jangan menghapus permintaan (pembatalan memakai status Dibatalkan).
Jangan mengubah halaman pengunjung selain merapikan import akibat langkah 1.
Jangan memasang paket baru. Jangan menjalankan Git.

Pemeriksaan: jelaskan file yang berubah dan cara uji: daftar tampil dan
filter status bekerja, ubah status dan catatan tersimpan setelah refresh,
metode kunjungan tanpa alamat ditolak, tombol Chat pelanggan membuka
WhatsApp yang benar, catat permintaan manual sumber Telepon muncul di
daftar, /ajukan masih berfungsi, dan semua halaman /admin/permintaan
dialihkan ke login di jendela incognito.
```

**Hasil:** Menu "Permintaan" ditambahkan di navigasi admin.
/admin/permintaan menampilkan daftar permintaan terbaru di atas dengan
label status berwarna, filter status, dan tampilan kartu di HP.
/admin/permintaan/[id] menampilkan detail lengkap, tombol "Chat pelanggan"
ke WhatsApp pelanggan, dan form untuk mengubah status, metode, alamat,
dan catatan admin. /admin/permintaan/baru dipakai untuk mencatat
permintaan dari WhatsApp, telepon, atau datang langsung. Validasi dan
normalisasi nomor dipindahkan ke lib/permintaan.js dan dipakai bersama
oleh form pengunjung dan admin. Semua akses memakai sesi admin
(requireAdmin), sehingga RLS tetap berlaku.

Pengujian lulus: ubah status dan catatan tersimpan setelah refresh,
metode kunjungan tanpa alamat ditolak, Chat pelanggan membuka WhatsApp
ke nomor yang benar, permintaan manual sumber Telepon muncul di daftar,
filter status bekerja, form /ajukan tetap berfungsi, dan
/admin/permintaan dialihkan ke login di jendela incognito.
Data uji dihapus setelah pengujian.

**Perbaikan:** Tidak ada.

## US-07 Daftar layanan admin dan US-10 Hapus layanan (bonus)

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, docs/user-stories.md bagian US-07 dan US-10,
dan docs/rancangan-teknis.md. Periksa app/admin/page.jsx,
components/TabelProduk.jsx, components/LabelHarga.jsx, lib/supabase/admin.js,
dan app/admin/actions.js. Tabel produk berisi layanan Berkah Tehnik.

Tugas:
1. US-07: app/admin/page.jsx mengambil daftar dari tabel produk memakai
   koneksi dari requireAdmin() (sesi admin, bukan secret key), urut
   berdasarkan nama. Jangan memakai lib/data-contoh.js lagi. Judul halaman
   "Layanan", tombol "Tambah layanan". Tampilkan pesan jika kosong atau
   gagal dimuat. Kolom harga memakai LabelHarga yang sudah ada.
2. US-10: tombol "Hapus" di TabelProduk memanggil Server Action
   hapusLayanan di app/admin/actions.js.
   - Sebelum menghapus, tampilkan konfirmasi di browser:
     "Hapus layanan <nama>? Permintaan lama tetap tersimpan, tetapi
     tidak lagi terhubung ke layanan ini."
   - Server Action memanggil requireAdmin() di awal, memvalidasi id,
     menghapus baris, lalu revalidatePath untuk /admin dan /.
   - Tampilkan pesan jika gagal.
3. Ganti semua teks "produk" di halaman admin dan TabelProduk menjadi
   "layanan". Hapus CatatanBelumAktif dari app/admin/page.jsx.
4. Di halaman detail permintaan admin, jika layanan_id kosong karena
   layanannya sudah dihapus, tampilkan "(layanan sudah dihapus)".

Batas: jangan mengerjakan form tambah dan ubah (US-08, US-09). Jangan
mengubah tabel, RLS, atau file SQL. Jangan memasang paket baru. Jangan
menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji: /admin menampilkan
9 layanan dari database; hapus satu layanan uji (konfirmasi muncul, baris
hilang dari /admin, dari beranda, dan dari Table Editor); batalkan
konfirmasi tidak menghapus apa pun.
```

**Hasil:** /admin menampilkan daftar layanan dari tabel produk lewat sesi
admin (requireAdmin), bukan data contoh. Judul dan tombol memakai kata
"layanan". Tombol Hapus meminta konfirmasi di browser; jika disetujui,
Server Action hapusLayanan (dengan requireAdmin) menghapus baris dan
daftar di /admin serta beranda ikut diperbarui. Detail permintaan yang
layanannya sudah dihapus menampilkan "(layanan sudah dihapus)".
Pengujian memakai baris uji "Uji Hapus": konfirmasi muncul, menekan Batal
tidak menghapus, menekan OK menghapus baris dari /admin, beranda, dan
Table Editor.

**Perbaikan:** Tidak ada.

## US-08 Tambah layanan dan US-09 Ubah layanan (bonus)

**Prompt:** *(disusun dengan bantuan Claude)*

```
Konteks: Baca AGENTS.md, docs/user-stories.md bagian US-08 dan US-09.
Periksa app/admin/produk/baru/page.jsx, app/admin/produk/[id]/ubah/page.jsx,
components/FormProduk.jsx, app/admin/actions.js, dan lib/supabase/admin.js.
Ikuti pola form yang sudah ada (useActionState, tombol "Memproses...").

Tugas:
1. FormProduk dipakai untuk tambah dan ubah, dengan isian:
   - Nama layanan* (2-100 karakter)
   - Kategori* (pilihan: AC, Elektronik besar, Elektronik kecil, Lainnya)
   - Harga mulai (angka bulat >= 0; keterangan di bawahnya:
     "Isi 0 jika harga menyesuaikan kerusakan")
   - Deskripsi* (maks. 1000 karakter)
   - Ikon/foto: pilihan dari ikon yang ada di public/layanan/
     (ac, kulkas, mesin-cuci, dispenser, magic-com, blender, kipas, lainnya)
2. US-08: Server Action tambahLayanan memanggil requireAdmin() di awal,
   memvalidasi isian di server, menyimpan ke tabel produk, revalidatePath
   untuk /admin dan /, lalu redirect ke /admin.
3. US-09: halaman ubah mengambil data lama berdasarkan id (memakai
   requireAdmin) dan mengisi form. Id tidak ada -> notFound().
   Server Action ubahLayanan memanggil requireAdmin(), memvalidasi, menyimpan,
   revalidatePath untuk /admin, /, dan /produk/<id>, lalu redirect ke /admin.
4. Gagal validasi: pesan per kolom, isian tetap ada. Gagal simpan: pesan
   jelas. Semua teks memakai kata "layanan". Hapus CatatanBelumAktif dari
   kedua halaman.

Batas: jangan mengubah tabel, RLS, atau file SQL. Jangan membuat fitur
upload foto (itu bonus lain). Jangan memasang paket baru. Jangan
menjalankan Git.

Pemeriksaan: jelaskan file yang berubah. Cara uji: tambah layanan uji
(muncul di /admin dan beranda), nama kosong ditolak, ubah harga layanan
uji menjadi 50000 (beranda menampilkan "Mulai Rp 50.000"), lalu hapus
layanan uji. Buka form tambah di jendela incognito: dialihkan ke login.
```

**Hasil:** FormProduk dipakai untuk tambah dan ubah layanan dengan isian
nama, kategori, harga mulai (0 = menyesuaikan kerusakan), deskripsi, dan
pilihan ikon. Server Action tambahLayanan dan ubahLayanan memanggil
requireAdmin(), memvalidasi di server, menyimpan ke tabel produk, lalu
kembali ke /admin. Form ubah terisi data lama; id yang tidak ada
menampilkan halaman tidak ditemukan.
Pengujian lulus: layanan uji muncul di /admin dan beranda, nama kosong
ditolak, harga diubah menjadi 50000 tampil "Mulai Rp 50.000" di beranda,
form tambah di jendela incognito dialihkan ke login. Layanan uji dihapus
setelah pengujian.

**Perbaikan:** Tidak ada.

## Catatan untuk bagian berikutnya

Mulai dari sini setiap fitur dikerjakan di branch terpisah, dibuat pull request, direview, lalu di-merge (latihan code review Sesi 12). Prompt ditulis ringkas; isi lengkap perubahan bisa dilihat di pull request yang disebut.

## US-11 Kategori, pencarian, dan Reset (Sesi 11) — PR #1, #12

**Prompt:** *(disusun dengan bantuan Claude)* Tambahkan tombol kategori (Semua, AC, Elektronik besar, Elektronik kecil, Lainnya), kolom cari "Cari layanan, contoh: kulkas", dan tombol Reset di beranda. Filter dan cari bisa digabung, link hasil bisa dibagikan lewat `?kategori=` dan `?q=`, kategori di luar daftar diabaikan, kata kunci maksimal 50 karakter. Hasil kosong menampilkan pesan, tombol WhatsApp, dan Reset. Jangan ubah tabel, RLS, atau admin.

Prompt lanjutan (PR #12): pencarian dengan form GET memuat ulang halaman, jadi ambil semua layanan sekali di server lalu saring di browser; cari saat mengetik (jeda 200 ms); URL diperbarui dengan `history.replaceState` tanpa melompat ke atas; jumlah hasil dalam `aria-live`; form tetap berfungsi tanpa JavaScript.

**Hasil:** Kategori dan pencarian menyaring langsung tanpa muat ulang, bisa digabung, URL bisa dibagikan, Reset mengembalikan semua layanan.

**Perbaikan:**
- Code review PR #1: tombol "Semua" tidak pernah aktif karena `kategori` bernilai `""`, bukan `null`. Diperbaiki dengan `kategori || null`.
- Sempat gagal push dari laptop ("Could not read from remote repository"); perbaikan di-commit lewat GitHub web, lalu laptop disamakan dengan `git reset --hard origin/main`.
- Versi pertama terasa seperti memuat ulang halaman; diganti menjadi penyaringan di browser (PR #12).

## US-29 Upload foto layanan dan validasi file (Sesi 11) — PR #2

**Persiapan (tanpa prompt):** bucket Storage `layanan` dibuat dengan `docs/storage-foto-layanan.sql` (publik untuk dilihat, hanya admin login yang boleh unggah/ganti/hapus, JPEG/PNG/WebP maks. 3 MB).

**Prompt:** *(disusun dengan bantuan Claude)* Buat `lib/upload.js` untuk cek ukuran (maks. 3 MB), tipe (JPEG/PNG/WebP), dan isi asli file dari byte awal. Tambahkan bagian "Foto layanan" di halaman ubah layanan. Server Action `unggahFotoLayanan` memanggil `requireAdmin()`, mengunggah lewat sesi admin (bukan secret key), menyimpan URL ke `foto_url`, menghapus file baru jika simpan gagal, dan menghapus file lama setelah berhasil. Hapus layanan juga menghapus fotonya.

**Hasil:** Foto JPG asli tampil di katalog dan detail. File di atas 3 MB dan PDF yang diganti nama `.jpg` ditolak. Foto tidak tertimpa saat data lain disimpan.

**Perbaikan:** Tidak ada. Catatan review: jika foto unggahan diganti kembali ke ikon lewat form data, file lama masih tersisa di Storage (tidak tampil).

## US-13 PWA (Sesi 12) — PR #3

**Persiapan (tanpa prompt):** ikon PWA dibuat dari logo: versi bulat transparan untuk `any`, versi kotak putih dengan zona aman untuk `maskable`, dan `apple-icon.png`.

**Prompt:** *(disusun dengan bantuan Claude)* Buat `app/manifest.js` (nama, `standalone`, warna tema `#0b2e59`, ikon any dan maskable), service worker `public/sw.js` yang hanya menyimpan ikon dan halaman `/offline`, navigasi network-first dengan cadangan `/offline`, dan tidak pernah menyimpan `/admin`, `/ajukan`, data katalog, Server Action, atau permintaan selain GET.

**Hasil:** Aplikasi bisa dipasang di HP dan laptop. Saat offline muncul halaman offline dengan nomor WhatsApp.

**Perbaikan:**
- Halaman offline tampil tanpa CSS dan logo karena file pendukung tidak di-cache. Diperbaiki: file `/_next/static/` disimpan dengan cache-first, logo dan ikon disimpan saat install, versi cache dinaikkan. Diuji dengan `npm run build` + `npm start -- -p 3002`.
- Code review: service worker juga aktif saat `npm run dev` sehingga file lama bisa tertahan di cache. Diperbaiki: service worker hanya didaftarkan di production.

## US-14 AI draf deskripsi layanan (Sesi 12) — PR #4

**Prompt:** *(disusun dengan bantuan Claude)* Server Action `buatDrafDeskripsi` di `app/admin/ai-actions.js` memanggil `requireAdmin()`, memvalidasi nama dan kategori, lalu memanggil Gemini REST API dari server dengan kunci di environment dan batas waktu 15 detik. Instruksi ke Gemini: 2–3 kalimat, hanya fakta Berkah Tehnik, tanpa harga, lama pengerjaan, angka garansi, atau janji lain. Draf hanya mengisi kolom deskripsi dan baru tersimpan saat admin menekan Simpan. Pesan jelas untuk kunci kosong, timeout, dan kuota habis (429).

**Hasil:** Draf muncul di kolom deskripsi dan bisa diedit. Nama kosong ditolak. Tab Network browser tidak menampilkan permintaan ke Gemini.

**Perbaikan:**
- Error 404 dari Gemini karena model default `gemini-2.5-flash` sudah tidak tersedia. Diganti `gemini-3.5-flash-lite` lewat `GEMINI_MODEL`.
- Draf pertama menulis "kategori elektronik besar" dan klaim "berpengalaman/profesional". Instruksi diperketat, parameter `temperature` yang sudah deprecated dihapus.

## Otomasi teks promo WhatsApp (Sesi 12) — PR #5

**Prompt:** *(disusun dengan bantuan Claude)* Pemicu: deskripsi layanan sudah disimpan. Aturan: `lib/promo.js` menyusun teks tetap dari nama, deskripsi, keterangan harga, wilayah, link detail, dan link WhatsApp, tanpa memanggil AI. Hasil: textarea yang bisa diedit, tombol Salin teks, dan Bagikan ke WhatsApp; tidak mengirim otomatis.

**Hasil:** Teks promo muncul di halaman ubah layanan, ikut berubah saat deskripsi disimpan, bisa disalin dan dibagikan.

**Perbaikan:** Tidak ada. Catatan pemakaian: buat teks promo dari link Vercel, karena link detail mengikuti alamat yang sedang dibuka.

## Tampilan baru: beranda, detail, dan form (PR #6, #7, #8)

**Prompt:** *(disusun dengan bantuan Claude)* Tiga prompt berurutan memakai acuan `docs/referensi-desain/beranda.html` (dibuat dengan bantuan Claude): (1) lebar penuh, komponen `Wadah`, navbar sticky, footer 3 kolom, tombol WhatsApp melayang, token warna dan animasi CSS dengan reduced motion; (2) beranda: hero biru tua dengan ilustrasi AC, pita keunggulan, layanan, cara kerja, wilayah, ajakan penutup, tanpa mengubah logika data; (3) detail layanan dan Ajukan servis dengan pita judul. Font Plus Jakarta Sans dipindah ke `next/font/google` (PR #8).

**Hasil:** Tampilan tidak lagi seperti template; animasi halus dan mati saat reduced motion; logika filter dan data tidak berubah.

**Perbaikan:** Poin font di prompt pertama terlewat oleh AI, lalu dikerjakan di PR #8. Logo navbar masih kotak, diganti versi bulat transparan.

## US-30 Desain admin dan Ringkasan — PR #9

**Prompt:** *(disusun dengan bantuan Claude)* (1) Sembunyikan header/footer publik di `/admin`; bilah atas biru tua; menu Ringkasan, Permintaan (badge jumlah menunggu), Layanan, Ganti password; menu bawah di HP; daftar layanan sebagai kartu di HP. (2) Halaman `/admin/ringkasan`: kartu jumlah per status (dihitung dengan count di database), selesai bulan ini (WIB), 5 permintaan menunggu terbaru, tombol cepat; login diarahkan ke Ringkasan.

**Hasil:** Admin rapi di HP dan desktop, pemilik langsung melihat permintaan yang perlu ditangani.

**Perbaikan:** Tidak ada.

## Nomor permintaan dan kabar status — PR #10

**Persiapan (tanpa prompt):** kolom `kode` ditambahkan dengan `docs/kode-permintaan.sql` (format `BT-XXXXXX`, unik, dibuat otomatis untuk data lama dan catatan manual). Diuji di database lokal: pengunjung tetap hanya bisa INSERT dan tidak bisa membaca.

**Prompt:** *(disusun dengan bantuan Claude)* Server membuat kode dengan `crypto` dan ikut menyimpannya (insert tanpa `.select()`, coba ulang sekali jika bentrok). Pesan berhasil menampilkan nomor permintaan dan tombol kirim ringkasan ke WhatsApp toko. Admin menampilkan kode di daftar, detail, dan Ringkasan, serta tombol "Kabari pelanggan via WhatsApp" dengan pesan sesuai status dan catatan yang sudah disimpan.

**Hasil:** Pelanggan mendapat nomor permintaan; pemilik bisa mengabari perkembangan dengan satu tombol.

**Perbaikan:** Tidak ada. Alasan desain: pelacakan status mandiri oleh pelanggan sengaja ditunda (di luar PRD) agar data pelanggan tidak bisa dibaca publik.

## Notifikasi toast dan dialog konfirmasi — PR #11

**Prompt:** *(disusun dengan bantuan Claude)* Buat sistem toast sendiri (tanpa paket) di `components/Toast.jsx`: berhasil hilang 4 detik, gagal bertahan, maksimal 3, `role="status"`/`role="alert"`. Error per kolom tetap di bawah kolom. Toast setelah redirect lewat `?notif=<kunci>` yang hanya memetakan kunci tetap di `lib/notifikasi.js`. Ganti `window.confirm` dengan `DialogKonfirmasi`. Ajukan servis berhasil memakai kartu sukses besar.

**Hasil:** Pesan berhasil/gagal tampil sebagai toast; `?notif=<script>` tidak menampilkan apa pun; hapus layanan lewat dialog modal.

**Perbaikan:** Tidak ada.

## US-K2 lanjutan: filter dan pencarian instan permintaan — PR #13

**Prompt:** *(disusun dengan bantuan Claude)* Daftar permintaan admin mengambil maksimal 500 data terbaru lewat sesi admin, lalu menyaring status dan pencarian (nama, nomor BT-, nomor WhatsApp dengan awalan 0/62/+62 dianggap sama) di browser tanpa muat ulang. Tombol status menampilkan jumlah; URL diperbarui tanpa melompat.

**Hasil:** Filter dan pencarian permintaan instan; kartu di Ringkasan tetap membuka daftar yang sudah tersaring.

**Perbaikan:** Commit sempat dibuat setelah PR #12 di-merge sehingga tidak ikut masuk `main`; dibuat PR baru (#13) dari branch yang sama.

## Tampilan kosong dan lihat password — PR #14

**Prompt:** *(disusun dengan bantuan Claude)* Komponen `KeadaanKosong` (ikon, judul, pesan, aksi; varian kosong dan gagal) untuk semua pesan kosong dan gagal. Komponen `InputPassword` dengan tombol mata (`aria-label`, `aria-pressed`, tidak mengirim form) untuk login dan ganti password.

**Hasil:** Data kosong, hasil filter kosong, dan gagal memuat tampil berbeda dan jelas; password bisa dilihat atau disembunyikan.

**Perbaikan:** Tidak ada.

## Konfirmasi keluar dan Laporan — PR #15

**Prompt:** *(disusun dengan bantuan Claude)* (1) Tombol Keluar membuka `DialogKonfirmasi`, setelah keluar muncul toast "Anda sudah keluar." (2) Halaman `/admin/laporan`: periode per bulan (WIB) atau semua, ringkasan per status/layanan/metode/sumber, unduh CSV (`app/admin/laporan/unduh/route.js` dengan `requireAdmin()`, pemisah `;`, BOM UTF-8, pencegahan rumus berbahaya di Excel, `Cache-Control: no-store`), dan cetak/simpan PDF.

**Hasil:** Pemilik bisa melihat ringkasan bulanan, mengunduh data ke Excel, dan mencetak laporan. Unduh laporan di jendela incognito dialihkan ke login.

**Perbaikan:** Tidak ada.
