"use client";

import { useActionState } from "react";
import Tombol from "@/components/Tombol";
import { hapusLayanan } from "@/app/admin/actions";

// Tombol hapus satu layanan. Minta konfirmasi di browser, lalu kirim ke
// Server Action `hapusLayanan`; Supabase dipanggil di server, bukan di sini.
export default function TombolHapusLayanan({ id, nama }) {
  const [state, kirim, sedangProses] = useActionState(hapusLayanan, null);

  function konfirmasi(event) {
    const setuju = window.confirm(
      `Hapus layanan ${nama}? Permintaan lama tetap tersimpan, tetapi tidak lagi terhubung ke layanan ini.`
    );
    if (!setuju) event.preventDefault();
  }

  return (
    <form action={kirim} onSubmit={konfirmasi} className="flex flex-col items-end gap-1">
      <input type="hidden" name="id" value={id} />
      <Tombol
        type="submit"
        varian="bahaya"
        disabled={sedangProses}
        className="disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sedangProses ? "Menghapus..." : "Hapus"}
      </Tombol>
      {state?.pesan && (
        <p role="alert" className="max-w-48 text-right text-xs font-semibold text-bahaya">
          {state.pesan}
        </p>
      )}
    </form>
  );
}
