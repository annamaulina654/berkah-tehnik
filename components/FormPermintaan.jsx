"use client";

import { useActionState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { kirimPermintaan } from "@/app/ajukan/actions";
import { pesanRingkasanKeToko, tautanWhatsApp } from "@/lib/permintaan";
import { toko } from "@/lib/toko";

const PILIHAN_METODE = [
  { nilai: "kunjungan", label: "Teknisi datang ke lokasi" },
  { nilai: "dibawa", label: "Barang dibawa ke tempat servis" },
  { nilai: "konsultasi", label: "Konsultasi dulu" },
];

const kelasIsian =
  "w-full rounded-lg border border-garis bg-latar px-3 py-2.5 text-base text-teks focus:border-utama focus:outline-none";

// Menebalkan nomor permintaan di dalam pesan berhasil.
function PesanDenganKode({ pesan, kode }) {
  const [sebelum, ...sisa] = pesan.split(kode);
  if (sisa.length === 0) return pesan;
  return (
    <>
      {sebelum}
      <strong className="font-mono text-base tracking-wider">{kode}</strong>
      {sisa.join(kode)}
    </>
  );
}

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
  ukuranTombol = "normal",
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
      {state?.pesan &&
        (state.berhasil ? (
          // Form dimuat ulang (key berganti), jadi animasi muncul diputar ulang setiap kiriman berhasil.
          <div
            role="status"
            className="flex animate-muncul items-start gap-3 rounded-2xl border border-green-700/30 bg-green-50 px-4 py-4 text-green-800"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-700 text-white"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="m5 10.5 3.2 3L15 6.5" />
              </svg>
            </span>
            <div className="flex flex-col gap-3 pt-1">
              <p className="text-sm font-semibold">
                {state.kode ? <PesanDenganKode pesan={state.pesan} kode={state.kode} /> : state.pesan}
              </p>
              {state.ringkasan && (
                <a
                  href={tautanWhatsApp(toko.nomorWhatsApp, pesanRingkasanKeToko(state.ringkasan))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-wa px-4 text-sm font-bold text-utama-gelap transition-[filter,box-shadow] duration-200 hover:shadow-md hover:brightness-95"
                >
                  Kirim ringkasan ke WhatsApp toko
                </a>
              )}
            </div>
          </div>
        ) : (
          <p role="alert" className="rounded-lg border border-bahaya px-4 py-3 text-sm font-semibold text-bahaya">
            {state.pesan}
          </p>
        ))}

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
        <div className="grid gap-2 sm:grid-cols-3">
          {PILIHAN_METODE.map((metode) => (
            <label
              key={metode.nilai}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-garis bg-latar px-3 py-3 text-sm font-semibold text-teks transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-utama/50 has-checked:border-utama has-checked:bg-aksen-lembut has-checked:text-utama has-checked:shadow-[inset_0_0_0_1px_var(--color-utama)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-utama"
            >
              <input
                type="radio"
                name="metode"
                value={metode.nilai}
                defaultChecked={nilai.metode === metode.nilai}
                className="h-5 w-5 shrink-0 accent-utama focus-visible:outline-none"
              />
              {metode.label}
            </label>
          ))}
        </div>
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
        ukuran={ukuranTombol}
        disabled={sedangProses}
        className="self-start disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sedangProses ? "Mengirim..." : labelTombol}
      </Tombol>
    </form>
  );
}
