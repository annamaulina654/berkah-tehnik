"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { buatDrafDeskripsi } from "@/app/admin/ai-actions";
import { IKON_LAYANAN, KATEGORI_LAYANAN } from "@/lib/layanan";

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

// Form tambah layanan (US-08) dan ubah layanan (US-09). Data tetap disimpan di tabel `produk`.
// Hanya mengirim data ke Server Action `aksi`; Supabase dipanggil di server, bukan di sini.
export default function FormProduk({ layanan, aksi, labelTombol }) {
  const [state, kirim, sedangProses] = useActionState(aksi, null);
  const nilai = state?.nilai ?? {
    nama: layanan?.nama ?? "",
    kategori: layanan?.kategori ?? "",
    harga: layanan ? String(layanan.harga ?? 0) : "0",
    deskripsi: layanan?.deskripsi ?? "",
    foto_url: layanan?.foto_url ?? "/layanan/lainnya.svg",
  };
  const error = state?.error ?? {};
  // Foto unggahan (bukan ikon bawaan) ditampilkan sebagai pilihan sendiri,
  // supaya tidak tertimpa ikon saat admin menyimpan data lain.
  const fotoUnggahan =
    layanan?.foto_url && !IKON_LAYANAN.some((ikon) => ikon.nilai === layanan.foto_url)
      ? layanan.foto_url
      : null;
  const pilihanFoto = fotoUnggahan
    ? [{ nilai: fotoUnggahan, label: "Foto yang diunggah" }, ...IKON_LAYANAN]
    : IKON_LAYANAN;

  const tandai = (nama) =>
    error[nama] ? { "aria-invalid": true, "aria-describedby": `error-${nama}` } : {};

  // US-14: draf deskripsi AI. Gemini dipanggil di server lewat `buatDrafDeskripsi`;
  // hasilnya hanya mengisi kolom deskripsi dan baru tersimpan saat form disimpan.
  const formRef = useRef(null);
  const deskripsiRef = useRef(null);
  const [infoAi, setInfoAi] = useState(null);
  const [sedangBuatDraf, mulaiBuatDraf] = useTransition();

  function buatDraf() {
    const isian = formRef.current.elements;
    const data = new FormData();
    data.set("nama", isian.nama.value);
    data.set("kategori", isian.kategori.value);

    setInfoAi(null);
    mulaiBuatDraf(async () => {
      try {
        const hasil = await buatDrafDeskripsi(data);
        if (hasil.draf) {
          deskripsiRef.current.value = hasil.draf;
          deskripsiRef.current.focus();
          setInfoAi({ berhasil: true, pesan: "Periksa draf AI sebelum disimpan." });
        } else {
          setInfoAi({ berhasil: false, pesan: hasil.pesan });
        }
      } catch {
        setInfoAi({ berhasil: false, pesan: "Draf gagal dibuat. Coba lagi atau tulis deskripsi secara manual." });
      }
    });
  }

  return (
    // key berganti setiap kiriman: form dimuat ulang dengan isian dari state (tetap terisi jika gagal).
    <form
      ref={formRef}
      key={state?.versi ?? "awal"}
      action={kirim}
      className="flex max-w-xl flex-col gap-4"
      noValidate
    >
      {state?.pesan && (
        <p role="alert" className="rounded-lg border border-bahaya px-4 py-3 text-sm font-semibold text-bahaya">
          {state.pesan}
        </p>
      )}

      {layanan && <input type="hidden" name="id" value={layanan.id} />}

      <Input
        label="Nama layanan *"
        name="nama"
        maxLength={100}
        placeholder="Contoh: Servis AC"
        defaultValue={nilai.nama}
        {...tandai("nama")}
      />
      <PesanKolom id="error-nama" pesan={error.nama} />

      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Kategori *
        <select name="kategori" defaultValue={nilai.kategori} className={kelasIsian} {...tandai("kategori")}>
          <option value="" disabled>
            Pilih kategori
          </option>
          {KATEGORI_LAYANAN.map((kategori) => (
            <option key={kategori} value={kategori}>
              {kategori}
            </option>
          ))}
        </select>
      </label>
      <PesanKolom id="error-kategori" pesan={error.kategori} />

      <Input
        label="Harga mulai (Rp)"
        name="harga"
        type="number"
        inputMode="numeric"
        min="0"
        step="1"
        defaultValue={nilai.harga}
        aria-describedby={error.harga ? "error-harga keterangan-harga" : "keterangan-harga"}
        aria-invalid={error.harga ? true : undefined}
      />
      <p id="keterangan-harga" className="-mt-2 text-sm text-teks-lembut">
        Isi 0 jika harga menyesuaikan kerusakan
      </p>
      <PesanKolom id="error-harga" pesan={error.harga} />

      <Input
        label="Deskripsi *"
        name="deskripsi"
        textarea
        maxLength={1000}
        defaultValue={nilai.deskripsi}
        ref={deskripsiRef}
        {...tandai("deskripsi")}
      />
      <PesanKolom id="error-deskripsi" pesan={error.deskripsi} />
      <div className="-mt-2 flex flex-col items-start gap-2">
        <Tombol
          type="button"
          varian="garis"
          onClick={buatDraf}
          disabled={sedangBuatDraf}
          className="disabled:cursor-not-allowed disabled:opacity-70"
        >
          {sedangBuatDraf ? "Membuat draf..." : "Buat draf deskripsi dengan AI"}
        </Tombol>
        {infoAi && (
          <p
            role={infoAi.berhasil ? "status" : "alert"}
            className={`text-sm ${infoAi.berhasil ? "font-semibold text-teks" : "text-bahaya"}`}
          >
            {infoAi.pesan}
          </p>
        )}
      </div>

      <fieldset className="flex flex-col gap-2" {...tandai("foto_url")}>
        <legend className="mb-1.5 text-sm font-semibold">
          {fotoUnggahan ? "Foto atau ikon layanan *" : "Ikon layanan *"}
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {pilihanFoto.map((ikon) => (
            <label
              key={ikon.nilai}
              className="flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-garis p-2 text-sm has-[:checked]:border-utama has-[:checked]:text-utama"
            >
              <img
                src={ikon.nilai}
                alt=""
                className={`h-12 w-12 ${ikon.nilai === fotoUnggahan ? "rounded object-cover" : "object-contain"}`}
              />
              <span className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name="foto_url"
                  value={ikon.nilai}
                  defaultChecked={nilai.foto_url === ikon.nilai}
                  className="h-4 w-4 accent-utama"
                />
                {ikon.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <PesanKolom id="error-foto_url" pesan={error.foto_url} />

      <div className="flex gap-3">
        <Tombol
          type="submit"
          disabled={sedangProses}
          className="disabled:cursor-not-allowed disabled:opacity-70"
        >
          {sedangProses ? "Memproses..." : labelTombol}
        </Tombol>
        <Tombol href="/admin" varian="garis">
          Batal
        </Tombol>
      </div>
    </form>
  );
}
