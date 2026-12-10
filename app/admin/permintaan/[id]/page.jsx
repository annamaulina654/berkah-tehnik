import Link from "next/link";
import { notFound } from "next/navigation";
import NavAdmin from "@/components/NavAdmin";
import LabelStatus from "@/components/LabelStatus";
import FormUbahPermintaan from "@/components/FormUbahPermintaan";
import { requireAdmin } from "@/lib/supabase/admin";
import { LABEL_METODE, LABEL_SUMBER, formatTanggal, idValid } from "@/lib/permintaan";

export default async function HalamanDetailPermintaan({ params }) {
  const { supabase } = await requireAdmin();

  const { id } = await params;
  if (!idValid(id)) notFound();

  const { data: permintaan, error } = await supabase
    .from("permintaan_servis")
    .select("*, produk(nama)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Gagal memuat permintaan:", error.message);
    return (
      <div className="flex flex-col gap-6 py-8">
        <NavAdmin />
        <TautanKembali />
        <p role="alert" className="rounded-2xl border border-bahaya px-4 py-6 text-bahaya">
          Permintaan gagal dimuat. Coba muat ulang halaman.
        </p>
      </div>
    );
  }
  if (!permintaan) notFound();

  const rincian = [
    ["Masuk", formatTanggal(permintaan.created_at)],
    ["Terakhir diubah", formatTanggal(permintaan.updated_at)],
    ["Nomor WhatsApp", permintaan.telepon],
    ["Layanan", permintaan.produk?.nama ?? "(layanan sudah dihapus)"],
    ["Jenis barang", permintaan.jenis_barang],
    ["Merek/tipe", permintaan.merek || "-"],
    ["Keluhan", permintaan.keluhan],
    ["Metode", LABEL_METODE[permintaan.metode]],
    ["Alamat", permintaan.alamat || "-"],
    ["Sumber", LABEL_SUMBER[permintaan.sumber]],
    ["Catatan admin", permintaan.catatan_admin || "-"],
  ];

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <TautanKembali />
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold">{permintaan.nama}</h1>
        <LabelStatus status={permintaan.status} />
      </div>

      <dl className="grid max-w-2xl gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr]">
        {rincian.map(([label, isi]) => (
          <div key={label} className="contents">
            <dt className="font-semibold text-teks-lembut">{label}</dt>
            <dd className="-mt-2 whitespace-pre-line break-words sm:mt-0">{isi}</dd>
          </div>
        ))}
      </dl>

      <a
        href={`https://wa.me/${permintaan.telepon.replace(/^\+/, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex self-start items-center justify-center rounded-lg bg-utama px-4 py-2.5 text-sm font-semibold text-white hover:bg-utama-gelap"
      >
        Chat pelanggan
      </a>

      <section aria-labelledby="judul-ubah" className="flex flex-col gap-4 border-t border-garis pt-6">
        <h2 id="judul-ubah" className="text-xl font-bold">
          Perbarui permintaan
        </h2>
        <FormUbahPermintaan permintaan={permintaan} />
      </section>
    </div>
  );
}

function TautanKembali() {
  return (
    <Link
      href="/admin/permintaan"
      className="self-start text-sm text-teks-lembut underline underline-offset-4 hover:text-utama"
    >
      Kembali ke daftar permintaan
    </Link>
  );
}
