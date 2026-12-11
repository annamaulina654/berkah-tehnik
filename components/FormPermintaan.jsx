"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { useToast } from "@/components/Toast";
import { kirimPermintaan } from "@/app/ajukan/actions";
import { pesanRingkasanKeToko, tautanWhatsApp } from "@/lib/permintaan";
import { toko } from "@/lib/toko";

const PILIHAN_METODE = [
  { nilai: "kunjungan", label: "Teknisi datang ke lokasi" },
  { nilai: "dibawa", label: "Barang dibawa ke tempat servis" },
  { nilai: "konsultasi", label: "Konsultasi dulu" },
];

const kelasIsian =
  "w-full rounded-lg border border-garis bg-latar px-3 py-2.5 text-base text-teks focus:border-utama focus:outline-none aria-[invalid=true]:border-bahaya aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-bahaya/40";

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
  const toast = useToast();
  // Versi hasil sukses yang sudah ditutup lewat "Ajukan servis lain".
  const [versiDitutup, setVersiDitutup] = useState(null);

  // Gagal: toast merah (pesan per kolom tetap di bawah kolomnya).
  // Berhasil di /ajukan: kartu sukses besar, bukan toast. Di admin: redirect + toast di halaman tujuan.
  useEffect(() => {
    if (state && !state.berhasil) toast.dariHasil(state);
  }, [state, toast]);

  if (state?.berhasil && state.versi !== versiDitutup) {
    return <KartuSukses hasil={state} onAjukanLagi={() => setVersiDitutup(state.versi)} />;
  }

  const nilai = state?.nilai ?? { layanan_id: layananTerpilih };
  const error = state?.error ?? {};

  // Atribut untuk kolom yang salah, supaya pembaca layar ikut membacakan pesannya.
  const tandai = (nama) =>
    error[nama] ? { "aria-invalid": true, "aria-describedby": `error-${nama}` } : {};

  return (
    // key berganti setiap kiriman: form dimuat ulang dengan isian dari state
    // (tetap terisi jika gagal, kosong jika berhasil).
    <form key={state?.versi ?? "awal"} action={kirim} className="flex max-w-xl flex-col gap-4" noValidate>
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

// Kartu sukses setelah form /ajukan berhasil (menggantikan isi form, bukan toast).
function KartuSukses({ hasil, onAjukanLagi }) {
  const toast = useToast();
  const judulRef = useRef(null);
  const [tersalin, setTersalin] = useState(false);

  // Pindahkan fokus ke judul supaya pembaca layar langsung membacakan hasilnya.
  useEffect(() => {
    judulRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!tersalin) return;
    const t = setTimeout(() => setTersalin(false), 2500);
    return () => clearTimeout(t);
  }, [tersalin]);

  async function salinNomor() {
    try {
      await navigator.clipboard.writeText(hasil.kode);
      setTersalin(true);
      toast.berhasil("Nomor permintaan disalin.");
    } catch {
      toast.gagal(`Nomor gagal disalin otomatis. Catat nomor ini: ${hasil.kode}`);
    }
  }

  return (
    <div className="flex animate-muncul flex-col items-center gap-5 py-4 text-center">
      <span aria-hidden="true" className="relative flex h-20 w-20 items-center justify-center rounded-full bg-green-700 text-white shadow-[0_12px_30px_-10px_rgb(21_128_61/0.6)]">
        <span className="absolute inset-0 animate-denyut rounded-full border-2 border-green-700 [animation-iteration-count:2]" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
          <path d="m5 12.5 4.2 4L19 7" pathLength="1" strokeDasharray="1" className="animate-gambar-centang" />
        </svg>
      </span>

      <div role="status">
        <h2 ref={judulRef} tabIndex={-1} className="text-2xl font-extrabold tracking-tight text-utama focus:outline-none">
          Permintaan terkirim
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-teks">{hasil.pesan}</p>
      </div>

      {hasil.kode && (
        <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl border border-garis bg-permukaan px-4 py-4">
          <p className="text-xs font-semibold text-teks-lembut">Nomor permintaan</p>
          <p className="font-mono text-2xl font-extrabold tracking-[0.15em] text-teks">{hasil.kode}</p>
          <button
            type="button"
            onClick={salinNomor}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-garis bg-latar px-4 text-sm font-semibold text-teks transition-colors duration-200 hover:border-utama hover:text-utama"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              {tersalin ? <path d="m5 12.5 4.2 4L19 7" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h10" /></>}
            </svg>
            {tersalin ? "Tersalin" : "Salin nomor"}
          </button>
        </div>
      )}

      <div className="flex w-full max-w-sm flex-col gap-2.5">
        {hasil.ringkasan && (
          <a
            href={tautanWhatsApp(toko.nomorWhatsApp, pesanRingkasanKeToko(hasil.ringkasan))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-wa px-[22px] text-[15px] font-bold text-utama-gelap transition-[filter,box-shadow] duration-200 hover:shadow-md hover:brightness-95"
          >
            Kirim ringkasan ke WhatsApp toko
          </a>
        )}
        <Tombol type="button" varian="garis" ukuran="besar" onClick={onAjukanLagi}>
          Ajukan servis lain
        </Tombol>
      </div>
    </div>
  );
}
