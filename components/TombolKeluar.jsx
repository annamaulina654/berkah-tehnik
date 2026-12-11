"use client";

import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import DialogKonfirmasi from "@/components/DialogKonfirmasi";
import { keluar } from "@/app/admin/actions";

// Tombol Keluar di bilah atas admin. Minta konfirmasi dulu lewat dialog,
// lalu kirim form ke Server Action `keluar` yang sudah ada.
export default function TombolKeluar() {
  const formRef = useRef(null);
  const [buka, setBuka] = useState(false);

  return (
    <form ref={formRef} action={keluar}>
      <button
        type="button"
        onClick={() => setBuka(true)}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/30 px-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-white"
      >
        Keluar
      </button>
      <IsiDialog buka={buka} setBuka={setBuka} formRef={formRef} />
    </form>
  );
}

// Di dalam <form> supaya useFormStatus tahu kapan aksi keluar sedang berjalan.
function IsiDialog({ buka, setBuka, formRef }) {
  const { pending } = useFormStatus();
  return (
    <DialogKonfirmasi
      buka={buka || pending}
      judul="Keluar dari admin?"
      pesan="Anda perlu login lagi untuk mengelola layanan dan permintaan."
      labelKonfirmasi="Keluar"
      labelProses="Keluar..."
      nada="utama"
      ikon="keluar"
      sedangProses={pending}
      onBatal={() => setBuka(false)}
      onKonfirmasi={() => formRef.current.requestSubmit()}
    />
  );
}
