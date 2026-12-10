"use client";

import { useActionState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { kirimPermintaan } from "@/app/ajukan/actions";

const PILIHAN_METODE = [
  { nilai: "kunjungan", label: "Teknisi datang ke lokasi" },
  { nilai: "dibawa", label: "Barang dibawa ke tempat servis" },
  { nilai: "konsultasi", label: "Konsultasi dulu" },
];

const kelasIsian =
  "w-full rounded-lg border border-garis bg-latar px-3 py-2.5 text-base text-teks focus:border-utama focus:outline-none";

function PesanKolom({ id, pesan }) {
  if (!pesan) return null;
  return (
    <p id={id} className="-mt-2 text-sm text-bahaya">
      {pesan}
    </p>
  );
}

// Form permintaan servis. Hanya mengirim data ke Server Action (default `kirimPermintaan`);
// Supabase dipanggil di server, bukan di sini.
// Dipakai ulang admin untuk mencatat permintaan manual: isi `aksi` dan `pilihanSumber`.
export default function FormPermintaan({
  daftarLayanan,
  layananTerpilih,
  aksi = kirimPermintaan,
  pilihanSumber,
  labelTombol = "Kirim permintaan",
}) {
  const [state, kirim, sedangProses] = useActionState(aksi, null);
  const nilai = state?.nilai ?? { layanan_id: layananTerpilih };
  const error = state?.error ?? {};

  // Atribut untuk kolom yang salah, supaya pembaca layar ikut membacakan pesannya.
  const tandai = (nama) =>
    error[nama] ? { "aria-invalid": true, "aria-describedby": `error-${nama}` } : {};

  return (
    // key berganti setiap kiriman: form dimuat ulang dengan isian dari state
    // (tetap terisi jika gagal, kosong jika berhasil).
    <form key={state?.versi ?? "awal"} action={kirim} className="flex max-w-xl flex-col gap-4" noValidate>
      {state?.pesan && (
        <p
          role={state.berhasil ? "status" : "alert"}
          className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
            state.berhasil ? "border-green-700 text-green-700" : "border-bahaya text-bahaya"
          }`}
        >
          {state.pesan}
        </p>
      )}

      {pilihanSumber && (
        <>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Sumber *
            <select name="sumber" defaultValue={nilai.sumber ?? ""} className={kelasIsian} {...tandai("sumber")}>
              <option value="" disabled>
                Pilih sumber
              </option>
              {Object.entries(pilihanSumber).map(([kode, label]) => (
                <option key={kode} value={kode}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <PesanKolom id="error-sumber" pesan={error.sumber} />
        </>
      )}

      <Input label="Nama *" name="nama" autoComplete="name" maxLength={100} defaultValue={nilai.nama} {...tandai("nama")} />
      <PesanKolom id="error-nama" pesan={error.nama} />

      <Input
        label="Nomor WhatsApp *"
        name="telepon"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Contoh: 0857 1234 5678"
        defaultValue={nilai.telepon}
        {...tandai("telepon")}
      />
      <PesanKolom id="error-telepon" pesan={error.telepon} />

      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Layanan *
        <select name="layanan_id" defaultValue={nilai.layanan_id ?? ""} className={kelasIsian} {...tandai("layanan_id")}>
          <option value="" disabled>
            Pilih layanan
          </option>
          {daftarLayanan.map((layanan) => (
            <option key={layanan.id} value={String(layanan.id)}>
              {layanan.nama}
            </option>
          ))}
        </select>
      </label>
      <PesanKolom id="error-layanan_id" pesan={error.layanan_id} />

      <Input
        label="Jenis barang *"
        name="jenis_barang"
        placeholder="Contoh: AC 1 PK, kulkas 2 pintu"
        maxLength={100}
        defaultValue={nilai.jenis_barang}
        {...tandai("jenis_barang")}
      />
      <PesanKolom id="error-jenis_barang" pesan={error.jenis_barang} />

      <Input label="Merek/tipe" name="merek" maxLength={100} defaultValue={nilai.merek} {...tandai("merek")} />
      <PesanKolom id="error-merek" pesan={error.merek} />

      <Input
        label="Keluhan *"
        name="keluhan"
        textarea
        maxLength={1000}
        placeholder="Contoh: AC tidak dingin dan menetes air"
        defaultValue={nilai.keluhan}
        {...tandai("keluhan")}
      />
      <PesanKolom id="error-keluhan" pesan={error.keluhan} />

      <fieldset className="flex flex-col gap-2" {...tandai("metode")}>
        <legend className="mb-1.5 text-sm font-semibold">Metode pelayanan *</legend>
        {PILIHAN_METODE.map((metode) => (
          <label key={metode.nilai} className="flex items-center gap-2 text-base">
            <input
              type="radio"
              name="metode"
              value={metode.nilai}
              defaultChecked={nilai.metode === metode.nilai}
              className="h-4 w-4 accent-utama"
            />
            {metode.label}
          </label>
        ))}
      </fieldset>
      <PesanKolom id="error-metode" pesan={error.metode} />

      <Input
        label="Alamat (wajib jika teknisi datang ke lokasi)"
        name="alamat"
        textarea
        autoComplete="street-address"
        maxLength={300}
        defaultValue={nilai.alamat}
        {...tandai("alamat")}
      />
      <PesanKolom id="error-alamat" pesan={error.alamat} />

      {/* Kolom jebakan bot: tersembunyi dari pengunjung dan pembaca layar. Tidak perlu di form admin. */}
      {!pilihanSumber && (
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      )}

      <Tombol
        type="submit"
        disabled={sedangProses}
        className="self-start disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sedangProses ? "Mengirim..." : labelTombol}
      </Tombol>
    </form>
  );
}
