-- Migrasi: nomor permintaan (kode) untuk permintaan_servis
-- Contoh kode: BT-7K3Q9A. Dibuat server saat form dikirim; untuk catatan manual
-- admin, database membuat kode otomatis jika server tidak mengirimnya.
-- Cara pakai: Supabase > SQL Editor > New query > tempel seluruh isi file ini > Run.
-- Aman dijalankan ulang.

-- 1. Fungsi pembuat kode acak (huruf besar + angka, tanpa 0/O/1/I agar tidak tertukar)
create or replace function public.buat_kode_permintaan()
returns text
language sql
volatile
set search_path = ''
as $$
  select 'BT-' || string_agg(
    substr('23456789ABCDEFGHJKLMNPQRSTUVWXYZ', 1 + floor(random() * 32)::int, 1), ''
  )
  from generate_series(1, 6);
$$;

-- 2. Kolom kode
alter table public.permintaan_servis
  add column if not exists kode text;

-- Isi kode untuk permintaan lama yang belum punya
update public.permintaan_servis
  set kode = public.buat_kode_permintaan()
  where kode is null;

alter table public.permintaan_servis
  alter column kode set default public.buat_kode_permintaan(),
  alter column kode set not null;

-- Format kode wajib BT- diikuti 6 huruf/angka
alter table public.permintaan_servis
  drop constraint if exists kode_format;
alter table public.permintaan_servis
  add constraint kode_format check (kode ~ '^BT-[23456789A-HJ-NP-Z]{6}$');

-- Kode unik
create unique index if not exists permintaan_servis_kode_idx
  on public.permintaan_servis (kode);

-- Catatan RLS: aturan lama tetap berlaku. Pengunjung tetap hanya boleh INSERT
-- (dengan kode yang dibuat server) dan tetap TIDAK boleh membaca tabel.
