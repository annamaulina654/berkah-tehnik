import Link from "next/link";
import NavAdmin from "@/components/NavAdmin";
import Tombol from "@/components/Tombol";
import LabelStatus from "@/components/LabelStatus";
import { requireAdmin } from "@/lib/supabase/admin";
import { LABEL_METODE, LABEL_SUMBER, LABEL_STATUS, STATUS, formatTanggal } from "@/lib/permintaan";

export default async function HalamanDaftarPermintaan({ searchParams }) {
  const { supabase } = await requireAdmin();

  const { status } = await searchParams;
  const filterStatus = STATUS.includes(status) ? status : null;

  let query = supabase
    .from("permintaan_servis")
    .select("id, kode, created_at, nama, telepon, metode, sumber, status, produk(nama)")
    .order("created_at", { ascending: false });
  if (filterStatus) query = query.eq("status", filterStatus);

  const { data, error } = await query;
  if (error) console.error("Gagal memuat permintaan:", error.message);
  const daftar = data ?? [];

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Permintaan servis</h1>
        <Tombol href="/admin/permintaan/baru">Catat permintaan</Tombol>
      </div>

      <nav aria-label="Filter status" className="flex flex-wrap gap-2 text-sm">
        <TautanFilter href="/admin/permintaan" aktif={!filterStatus}>
          Semua
        </TautanFilter>
        {STATUS.map((kode) => (
          <TautanFilter key={kode} href={`/admin/permintaan?status=${kode}`} aktif={filterStatus === kode}>
            {LABEL_STATUS[kode]}
          </TautanFilter>
        ))}
      </nav>

      {error ? (
        <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
          Permintaan gagal dimuat. Coba muat ulang halaman.
        </p>
      ) : daftar.length === 0 ? (
        <p className="rounded-2xl bg-permukaan px-4 py-6 text-teks">
          {filterStatus
            ? `Belum ada permintaan dengan status ${LABEL_STATUS[filterStatus]}.`
            : "Belum ada permintaan servis."}
        </p>
      ) : (
        <>
          {/* HP: kartu */}
          <ul className="flex flex-col gap-3 md:hidden">
            {daftar.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/admin/permintaan/${p.id}`}
                  className="flex flex-col gap-1.5 rounded-2xl border border-garis bg-latar p-4 hover:border-utama"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-semibold">{p.nama}</span>
                    <LabelStatus status={p.status} />
                  </div>
                  <span className="text-sm">{p.produk?.nama ?? "Layanan dihapus"}</span>
                  <span className="text-sm text-teks-lembut">
                    {p.telepon} · {LABEL_METODE[p.metode]} · {LABEL_SUMBER[p.sumber]}
                  </span>
                  <span className="text-xs text-teks-lembut">
                    <span className="font-mono font-semibold text-teks">{p.kode}</span> · {formatTanggal(p.created_at)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Layar lebar: tabel */}
          <div className="hidden overflow-x-auto rounded-2xl border border-garis md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-permukaan">
                <tr>
                  <th className="px-4 py-3 font-semibold">No. permintaan</th>
                  <th className="px-4 py-3 font-semibold">Masuk</th>
                  <th className="px-4 py-3 font-semibold">Nama</th>
                  <th className="px-4 py-3 font-semibold">WhatsApp</th>
                  <th className="px-4 py-3 font-semibold">Layanan</th>
                  <th className="px-4 py-3 font-semibold">Metode</th>
                  <th className="px-4 py-3 font-semibold">Sumber</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {daftar.map((p) => (
                  <tr key={p.id} className="border-t border-garis">
                    <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold">{p.kode}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-teks-lembut">{formatTanggal(p.created_at)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/permintaan/${p.id}`} className="font-semibold text-utama underline underline-offset-4">
                        {p.nama}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">{p.telepon}</td>
                    <td className="px-4 py-3">{p.produk?.nama ?? "Layanan dihapus"}</td>
                    <td className="px-4 py-3">{LABEL_METODE[p.metode]}</td>
                    <td className="px-4 py-3">{LABEL_SUMBER[p.sumber]}</td>
                    <td className="px-4 py-3">
                      <LabelStatus status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function TautanFilter({ href, aktif, children }) {
  return (
    <Link
      href={href}
      aria-current={aktif ? "page" : undefined}
      className={`rounded-full border px-3 py-1 font-semibold ${
        aktif ? "border-utama bg-utama text-white" : "border-garis bg-latar text-teks hover:border-utama"
      }`}
    >
      {children}
    </Link>
  );
}
