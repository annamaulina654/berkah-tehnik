"use client";

import { useActionState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { ubahPermintaan } from "@/app/admin/permintaan/actions";
import { LABEL_METODE, LABEL_STATUS } from "@/lib/permintaan";

const kelasIsian =
  "w-full rounded-lg border border-garis bg-latar px-3 py-2.5 text-base text-teks focus:border-utama focus:outline-none";

function PesanKolom({ pesan }) {
  if (!pesan) return null;
  return <p className="-mt-2 text-sm text-bahaya">{pesan}</p>;
}

// Form admin untuk mengubah status, metode, alamat, dan catatan satu permintaan.
// Supabase dipanggil di server lewat Server Action `ubahPermintaan`.
export default function FormUbahPermintaan({ permintaan }) {
  const [state, kirim, sedangProses] = useActionState(ubahPermintaan, null);
  const nilai = state?.nilai ?? {
    status: permintaan.status,
    metode: permintaan.metode,
    alamat: permintaan.alamat ?? "",
    catatan_admin: permintaan.catatan_admin ?? "",
  };
  const error = state?.error ?? {};

  return (
    // key berganti setiap kiriman agar isian dimuat ulang dari state.
    <form key={state?.versi ?? "awal"} action={kirim} className="flex max-w-xl flex-col gap-4" noValidate>
      <input type="hidden" name="id" value={permintaan.id} />

      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Status *
        <select name="status" defaultValue={nilai.status} className={kelasIsian} aria-invalid={!!error.status}>
          {Object.entries(LABEL_STATUS).map(([kode, label]) => (
            <option key={kode} value={kode}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p className="-mt-2 text-xs text-teks-lembut">
        Pilih "Dijadwalkan" hanya setelah jadwal dikonfirmasi pemilik.
      </p>
      <PesanKolom pesan={error.status} />

      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Metode pelayanan *
        <select name="metode" defaultValue={nilai.metode} className={kelasIsian} aria-invalid={!!error.metode}>
          {Object.entries(LABEL_METODE).map(([kode, label]) => (
            <option key={kode} value={kode}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <PesanKolom pesan={error.metode} />

      <Input
        label="Alamat (wajib jika teknisi datang)"
        name="alamat"
        textarea
        maxLength={300}
        defaultValue={nilai.alamat}
        aria-invalid={!!error.alamat}
      />
      <PesanKolom pesan={error.alamat} />

      <Input
        label="Catatan admin"
        name="catatan_admin"
        textarea
        maxLength={1000}
        placeholder="Contoh: jadwal kunjungan Sabtu 14 Des, pukul 10.00"
        defaultValue={nilai.catatan_admin}
        aria-invalid={!!error.catatan_admin}
      />
      <PesanKolom pesan={error.catatan_admin} />

      {state?.pesan && (
        <p
          role={state.berhasil ? "status" : "alert"}
          className={`text-sm font-semibold ${state.berhasil ? "text-green-700" : "text-bahaya"}`}
        >
          {state.pesan}
        </p>
      )}

      <Tombol
        type="submit"
        disabled={sedangProses}
        className="self-start disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sedangProses ? "Memproses..." : "Simpan perubahan"}
      </Tombol>
    </form>
  );
}
