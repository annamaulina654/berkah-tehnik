-- Storage untuk foto layanan Berkah Tehnik (Sesi 11: upload foto)
-- Cara pakai: Supabase > SQL Editor > New query > tempel seluruh isi file ini > Run.
-- Aman dijalankan ulang.

-- 1. Bucket "layanan": foto bisa dilihat publik lewat URL,
--    hanya JPEG/PNG/WebP, maksimal 3 MB (batas kedua setelah pemeriksaan di server).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('layanan', 'layanan', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 2. Aturan akses file.
--    Pengunjung hanya melihat foto lewat URL publik bucket; tidak ada izin unggah,
--    ganti, atau hapus untuk pengunjung.
--    Admin yang login boleh mengunggah, mengganti, dan menghapus foto di bucket ini saja.
drop policy if exists "admin_unggah_foto_layanan" on storage.objects;
drop policy if exists "admin_ganti_foto_layanan" on storage.objects;
drop policy if exists "admin_hapus_foto_layanan" on storage.objects;
drop policy if exists "admin_lihat_foto_layanan" on storage.objects;

create policy "admin_unggah_foto_layanan" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'layanan');

create policy "admin_ganti_foto_layanan" on storage.objects
  for update to authenticated
  using (bucket_id = 'layanan')
  with check (bucket_id = 'layanan');

create policy "admin_hapus_foto_layanan" on storage.objects
  for delete to authenticated
  using (bucket_id = 'layanan');

-- Dibutuhkan agar admin bisa mengganti dan menghapus file lewat API.
create policy "admin_lihat_foto_layanan" on storage.objects
  for select to authenticated
  using (bucket_id = 'layanan');
