-- Langganan notifikasi push untuk admin Berkah Tehnik.
-- Satu baris = satu perangkat/browser admin yang mengaktifkan notifikasi.
-- Jalankan di Supabase -> SQL Editor. Aman dijalankan ulang.

create table if not exists public.langganan_push (
  id bigint generated always as identity primary key,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  perangkat text,
  created_at timestamptz not null default now(),
  constraint endpoint_https check (endpoint like 'https://%')
);

alter table public.langganan_push enable row level security;

-- Pengunjung (anon) tidak boleh apa pun. Admin (authenticated) boleh kelola.
revoke all on public.langganan_push from anon;
grant select, insert, update, delete on public.langganan_push to authenticated;

drop policy if exists admin_kelola_langganan on public.langganan_push;
create policy admin_kelola_langganan on public.langganan_push
  for all to authenticated
  using (true)
  with check (true);
