# Berkah Tehnik — Katalog dan Permintaan Servis

Website untuk **Berkah Tehnik**, jasa pemasangan AC dan servis elektronik rumah tangga di Bangkalan dan Surabaya. Pelanggan bisa melihat layanan, bertanya lewat WhatsApp, dan mengajukan permintaan servis tanpa login. Pemilik mengelola permintaan, layanan, dan laporan dari halaman admin, termasuk dari HP.

Dibuat untuk tugas akhir **CHAT Online 2026 (Creative Hub for App Talent)**, dari template [Katalog UMKM](https://github.com/andixurniawan/katalog-umkm).

- **Aplikasi:** https://berkah-tehnik-z1lp.vercel.app
- **PRD dan catatan wawancara:** [`docs/PRD.md`](docs/PRD.md), [`docs/catatan-wawancara.md`](docs/catatan-wawancara.md)
- **Panduan tampilan:** [`DESIGN.md`](DESIGN.md), pratinjau di [`docs/referensi-desain/`](docs/referensi-desain/)
- **Jurnal prompt:** [`PROMPTS.md`](PROMPTS.md)

## Tentang aplikasi ini

- **Nama usaha:** Berkah Tehnik — Kmp. Pangloros, Desa Ba'engas, Kec. Labang, Kab. Bangkalan
- **Pembuat:** Anna Maulina
- **Link aplikasi:** https://berkah-tehnik-z1lp.vercel.app
- **Fitur khusus klien:**
  - US-K1 Formulir permintaan servis tanpa login, dengan nomor permintaan `BT-XXXXXX`
  - US-K2 Kelola permintaan: daftar, filter dan pencarian instan, ubah status/metode/catatan, chat dan kabari pelanggan via WhatsApp, catat permintaan manual
- **Fitur bonus yang dikerjakan:** US-07 sampai US-10 (kelola layanan), US-11 (kategori dan pencarian), US-13 (PWA), US-14 (AI draf deskripsi), US-29 (upload foto), US-30 (Ringkasan admin), teks promo WhatsApp otomatis, laporan CSV/PDF
- **Catatan:** tabel `produk` dari template dipakai untuk menyimpan layanan servis. Harga diisi 0 karena harga menyesuaikan kerusakan (keputusan pemilik), sehingga tampil "Harga menyesuaikan kerusakan, dicek dulu oleh teknisi".

## Fitur

### Untuk pelanggan (tanpa login)

| Fitur | Keterangan |
| --- | --- |
| Katalog layanan | 9 layanan dari database, dengan ikon atau foto, kategori, dan keterangan harga |
| Kategori dan pencarian | Menyaring langsung tanpa muat ulang; link hasil bisa dibagikan |
| Detail layanan | Deskripsi, garansi, metode pelayanan |
| Pesan via WhatsApp | Pesan otomatis berisi nama layanan dan keterangan harga |
| Ajukan servis | Formulir dengan validasi di server; setelah terkirim muncul nomor permintaan |
| PWA | Bisa dipasang di layar utama HP; ada halaman offline |

### Untuk admin (pemilik)

| Fitur | Keterangan |
| --- | --- |
| Ringkasan | Jumlah permintaan per status, permintaan yang menunggu, tombol cepat |
| Permintaan | Filter status, cari nama/nomor permintaan/WhatsApp, ubah status, catatan jadwal, kabari pelanggan, catat permintaan dari telepon atau WhatsApp |
| Layanan | Tambah, ubah, hapus layanan; upload foto; draf deskripsi dengan AI; teks promo WhatsApp |
| Laporan | Ringkasan per bulan, unduh CSV untuk Excel, cetak / simpan PDF |
| Akun | Login, ganti password, keluar dengan konfirmasi |

## Teknologi

- **Next.js 16** (App Router, Server Actions) dan **Tailwind CSS**
- **Supabase**: database Postgres, Auth, Storage, Row Level Security
- **Gemini API** untuk draf deskripsi (dipanggil dari server)
- **Vercel** untuk deploy, **GitHub** untuk kode dan code review lewat pull request

## Menjalankan di laptop

1. Clone dan pasang paket:

   ```bash
   git clone https://github.com/annamaulina654/berkah-tehnik.git
   cd berkah-tehnik
   npm install
   ```

2. Siapkan proyek Supabase. Di **SQL Editor**, jalankan file berikut secara berurutan:

   | Urutan | File | Isi |
   | --- | --- | --- |
   | 1 | `docs/schema.sql` | Tabel `produk` dan RLS |
   | 2 | `docs/permintaan-servis.sql` | Tabel `permintaan_servis` dan RLS (pengunjung hanya boleh mengirim) |
   | 3 | `docs/kode-permintaan.sql` | Kolom nomor permintaan `BT-XXXXXX` |
   | 4 | `docs/storage-foto-layanan.sql` | Bucket foto layanan dan aturan aksesnya |
   | 5 | `docs/langganan-push.sql` | Tabel `langganan_push` untuk notifikasi push admin (hanya admin yang login) |

   Data layanan Berkah Tehnik diisi lewat **Table Editor** atau halaman admin. Buat satu akun admin di **Authentication > Users** dan matikan pendaftaran akun baru.

3. Salin `.env.example` menjadi `.env.local`, lalu isi:

   | Variabel | Sumber |
   | --- | --- |
   | `SUPABASE_URL` | Supabase > Project Settings > API (format `https://xxxx.supabase.co`) |
   | `SUPABASE_PUBLISHABLE_KEY` | Supabase > API Keys |
   | `SUPABASE_SECRET_KEY` | Supabase > API Keys (rahasia, hanya server) |
   | `GEMINI_API_KEY` | Google AI Studio (rahasia, hanya server) |
   | `GEMINI_MODEL` | Opsional, default `gemini-3.5-flash-lite` |
   | `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Kunci publik VAPID dari `npx web-push generate-vapid-keys` (boleh terlihat di browser) |
   | `VAPID_PRIVATE_KEY` | Kunci privat VAPID dari perintah yang sama (rahasia, tanpa awalan `NEXT_PUBLIC_`) |
   | `VAPID_SUBJECT` | Kontak pengirim notifikasi, format `mailto:email@contoh.com` |

   Isi variabel yang sama di **Vercel > Settings > Environment Variables**, lalu Redeploy.

   Kunci VAPID cukup dibuat sekali dan dipakai sama di laptop dan Vercel. Jika kunci diganti, semua perangkat admin harus mengaktifkan notifikasi lagi. Jika salah satu variabel VAPID kosong, notifikasi push dilewati tanpa error.

4. Jalankan:

   ```bash
   npm run dev
   ```

   Buka `http://localhost:3000`. Untuk menguji PWA dan halaman offline, pakai versi produksi: `npm run build` lalu `npm start`.

## Alur kerja pengembangan

Setiap fitur dikerjakan di branch sendiri, lalu digabung lewat pull request setelah direview:

```bash
git checkout -b fitur/nama-fitur
# kerjakan dengan AI agent, uji, lalu:
git add .
git commit -m "feat(US-xx): deskripsi singkat dalam bahasa Inggris"
git push -u origin fitur/nama-fitur
```

Pesan commit memakai format Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `chore:`). Setiap push ke `main` otomatis di-deploy oleh Vercel.

## Keamanan

- Semua halaman dan aksi admin diperiksa dua lapis: `proxy.js` dan `requireAdmin()` di server.
- RLS aktif di semua tabel. Pengunjung hanya boleh mengirim permintaan baru dan tidak bisa membaca data permintaan siapa pun.
- Secret key dan kunci Gemini hanya ada di server (`.env.local` dan Vercel), tidak di-commit, dan tanpa awalan `NEXT_PUBLIC_`.
- Upload foto dibatasi JPEG/PNG/WebP maks. 3 MB, dan isi file diperiksa di server.
- Laporan CSV hanya untuk admin dan mencegah rumus berbahaya saat dibuka di Excel.
- Notifikasi push hanya berisi nomor permintaan dan nama layanan (tanpa nama, WhatsApp, alamat, atau keluhan pelanggan) karena tampil di layar kunci. Secret key dipakai untuk membaca langganan dan menghapus langganan kedaluwarsa (`lib/push.js`); simpan dan hapus langganan dari admin tetap lewat sesi login.

## Isi repo

| File atau folder | Isi |
| --- | --- |
| `AGENTS.md` | Aturan untuk AI agent, termasuk konteks Berkah Tehnik |
| `DESIGN.md` | Warna, huruf, komponen, gerak, notifikasi, aturan admin |
| `PROMPTS.md` | Jurnal prompt, hasil, dan perbaikan per fitur |
| `docs/PRD.md` | Kebutuhan produk yang disahkan pemilik |
| `docs/catatan-wawancara.md` | Hasil wawancara dan konfirmasi pemilik |
| `docs/*.sql` | Skema database, RLS, dan Storage |
| `docs/referensi-desain/` | Acuan desain beranda dan pratinjaunya |
| `docs/checklist-*.md` | Checklist keamanan dan pengujian dari template |
| `lib/` | Identitas toko, aturan permintaan, laporan, promo, upload, koneksi Supabase |
| `app/` | Halaman publik dan admin |
| `components/` | Komponen tampilan |

## Kredit

Template awal: [Katalog UMKM](https://github.com/andixurniawan/katalog-umkm) oleh Andi Kurniawan untuk CHAT 2026. Logo dan data usaha dipakai atas izin pemilik Berkah Tehnik.
