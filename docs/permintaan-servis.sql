-- Migrasi: tabel permintaan servis (US-K1 dan US-K2) Berkah Tehnik
-- Cara pakai: Supabase > SQL Editor > New query > tempel seluruh isi file ini > Run.
-- Aman dijalankan ulang.

-- 1. Tabel
create table if not exists public.permintaan_servis (
  id bigint generated always as identity primary key,
  layanan_id bigint references public.produk (id) on delete set null,
  nama text not null check (char_length(btrim(nama)) between 2 and 100),
  telepon text not null check (telepon ~ '^\+62[0-9]{8,13}$'),
  jenis_barang text not null check (char_length(btrim(jenis_barang)) between 2 and 100),
  merek text check (merek is null or char_length(merek) <= 100),
  keluhan text not null check (char_length(btrim(keluhan)) between 5 and 1000),
  metode text not null check (metode in ('kunjungan', 'dibawa', 'konsultasi')),
  alamat text check (alamat is null or char_length(alamat) <= 300),
  sumber text not null default 'website'
    check (sumber in ('website', 'whatsapp', 'telepon', 'datang_langsung')),
  status text not null default 'menunggu'
    check (status in ('menunggu', 'dikonfirmasi', 'dijadwalkan', 'dikerjakan', 'selesai', 'dibatalkan')),
  catatan_admin text check (catatan_admin is null or char_length(catatan_admin) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Alamat wajib jika pelanggan memilih kunjungan teknisi
  constraint alamat_wajib_untuk_kunjungan
    check (metode <> 'kunjungan' or char_length(btrim(coalesce(alamat, ''))) >= 5)
);

create index if not exists permintaan_servis_created_at_idx
  on public.permintaan_servis (created_at desc);
create index if not exists permintaan_servis_status_idx
  on public.permintaan_servis (status);

-- 2. updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists permintaan_servis_updated_at on public.permintaan_servis;
create trigger permintaan_servis_updated_at
  before update on public.permintaan_servis
  for each row execute function public.set_updated_at();

-- 3. Hak akses dasar
revoke all on public.permintaan_servis from anon, authenticated;
grant insert on public.permintaan_servis to anon;
grant select, insert, update, delete on public.permintaan_servis to authenticated;

-- 4. Row Level Security
alter table public.permintaan_servis enable row level security;

drop policy if exists "pengunjung_kirim_permintaan" on public.permintaan_servis;
drop policy if exists "admin_baca_permintaan" on public.permintaan_servis;
drop policy if exists "admin_tambah_permintaan" on public.permintaan_servis;
drop policy if exists "admin_ubah_permintaan" on public.permintaan_servis;
drop policy if exists "admin_hapus_permintaan" on public.permintaan_servis;

-- Pengunjung (tanpa login) HANYA boleh mengirim permintaan baru dari website,
-- dengan status awal "menunggu" dan tanpa catatan admin.
-- Pengunjung TIDAK boleh membaca, mengubah, atau menghapus permintaan apa pun.
create policy "pengunjung_kirim_permintaan" on public.permintaan_servis
  for insert to anon
  with check (sumber = 'website' and status = 'menunggu' and catatan_admin is null);

-- Admin yang login boleh membaca dan mengelola semua permintaan.
create policy "admin_baca_permintaan" on public.permintaan_servis
  for select to authenticated using (true);

create policy "admin_tambah_permintaan" on public.permintaan_servis
  for insert to authenticated with check (true);

create policy "admin_ubah_permintaan" on public.permintaan_servis
  for update to authenticated using (true) with check (true);

create policy "admin_hapus_permintaan" on public.permintaan_servis
  for delete to authenticated using (true);
