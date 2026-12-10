"use client";

import { useActionState, useState } from "react";
import Tombol from "@/components/Tombol";
import { unggahFotoLayanan } from "@/app/admin/actions";

// Form unggah foto layanan (US-29), terpisah dari form data layanan.
// File dikirim ke Server Action `unggahFotoLayanan`; pemeriksaan dan upload terjadi di server.
export default function FormFotoLayanan({ layanan }) {
  const [state, kirim, sedangProses] = useActionState(unggahFotoLayanan, null);
  const [errorUkuran, setErrorUkuran] = useState("");

  // Cek awal di browser: file di atas batas body Server Action (4 MB) ditolak Next.js
  // sebelum sampai ke server, sehingga pesannya tidak jelas. Pemeriksaan utama tetap di server.
  function periksaSebelumKirim(event) {
    const file = event.currentTarget.elements.foto?.files?.[0];
    if (file && file.size > 3 * 1024 * 1024) {
      event.preventDefault();
      setErrorUkuran("Ukuran foto lebih dari 3 MB. Kecilkan dulu lalu unggah lagi.");
    } else {
      setErrorUkuran("");
    }
  }
  const pesan = errorUkuran || state?.pesan;
  const berhasil = !errorUkuran && state?.berhasil;

  return (
    <section aria-labelledby="judul-foto" className="flex max-w-xl flex-col gap-4">
      <h2 id="judul-foto" className="text-xl font-bold">
        Foto layanan
      </h2>
      <img
        src={layanan.foto_url || "/layanan/lainnya.svg"}
        alt={`Foto ${layanan.nama} saat ini`}
        className="aspect-square w-40 rounded-2xl border border-garis bg-permukaan object-cover"
      />

      {/* key berganti setiap kiriman agar pilihan file dikosongkan. */}
      <form
        key={state?.versi ?? "awal"}
        action={kirim}
        onSubmit={periksaSebelumKirim}
        className="flex flex-col gap-3"
      >
        <input type="hidden" name="id" value={layanan.id} />
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Pilih foto
          <input
            type="file"
            name="foto"
            accept="image/jpeg,image/png,image/webp"
            required
            aria-describedby="keterangan-foto"
            className="text-sm font-normal file:mr-3 file:rounded-lg file:border file:border-garis file:bg-latar file:px-3 file:py-2 file:font-semibold file:text-teks"
          />
        </label>
        <p id="keterangan-foto" className="-mt-1 text-sm text-teks-lembut">
          JPG, PNG, atau WebP, maksimal 3 MB
        </p>

        {pesan && (
          <p
            role={berhasil ? "status" : "alert"}
            className={`text-sm font-semibold ${berhasil ? "text-green-700" : "text-bahaya"}`}
          >
            {pesan}
          </p>
        )}

        <Tombol
          type="submit"
          disabled={sedangProses}
          className="self-start disabled:cursor-not-allowed disabled:opacity-70"
        >
          {sedangProses ? "Mengunggah..." : "Unggah foto"}
        </Tombol>
      </form>
    </section>
  );
}
