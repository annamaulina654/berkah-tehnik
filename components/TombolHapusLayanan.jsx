"use client";

import { useActionState, useRef, useState } from "react";
import Tombol from "@/components/Tombol";
import DialogKonfirmasi from "@/components/DialogKonfirmasi";
import { useToast } from "@/components/Toast";
import { hapusLayanan } from "@/app/admin/actions";

// Tombol hapus satu layanan. Konfirmasi lewat dialog, lalu kirim ke Server Action
// `hapusLayanan`; Supabase dipanggil di server, bukan di sini.
export default function TombolHapusLayanan({ id, nama }) {
  const toast = useToast();
  const formRef = useRef(null);
  const [buka, setBuka] = useState(false);

  // Toast dipanggil di sini (bukan di useEffect) karena setelah berhasil baris ini
  // langsung hilang dari daftar, sehingga efeknya bisa tidak sempat berjalan.
  const [, kirim, sedangProses] = useActionState(async (stateSebelumnya, formData) => {
    const hasil = await hapusLayanan(stateSebelumnya, formData);
    setBuka(false);
    if (hasil?.berhasil) toast.berhasil(`Layanan ${nama} dihapus.`);
    else toast.gagal(hasil?.pesan || "Layanan gagal dihapus. Coba lagi.");
    return hasil;
  }, null);

  return (
    <form ref={formRef} action={kirim}>
      <input type="hidden" name="id" value={id} />
      <Tombol
        type="button"
        varian="bahaya"
        onClick={() => setBuka(true)}
        disabled={sedangProses}
        className="disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sedangProses ? "Menghapus..." : "Hapus"}
      </Tombol>
      <DialogKonfirmasi
        buka={buka}
        judul={`Hapus layanan ${nama}?`}
        pesan="Permintaan lama tetap tersimpan, tetapi tidak lagi terhubung ke layanan ini."
        sedangProses={sedangProses}
        onBatal={() => setBuka(false)}
        onKonfirmasi={() => formRef.current.requestSubmit()}
      />
    </form>
  );
}
