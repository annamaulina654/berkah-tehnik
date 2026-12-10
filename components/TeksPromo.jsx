"use client";

import { useState } from "react";
import Tombol from "@/components/Tombol";

// Teks promo WhatsApp di halaman ubah layanan. Teks disusun di server;
// admin bisa mengedit, menyalin, atau membuka WhatsApp untuk memilih kontak sendiri.
// Tidak ada pesan yang dikirim otomatis.
export default function TeksPromo({ teksAwal }) {
  const [teks, setTeks] = useState(teksAwal);
  const [status, setStatus] = useState(null); // null | "tersalin" | "gagal"

  async function salin() {
    try {
      await navigator.clipboard.writeText(teks);
      setStatus("tersalin");
    } catch {
      setStatus("gagal");
    }
  }

  return (
    <section aria-labelledby="judul-promo" className="flex max-w-xl flex-col gap-3">
      <h2 id="judul-promo" className="text-xl font-bold">
        Teks promo
      </h2>

      {teksAwal ? (
        <>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Teks untuk WhatsApp
            <textarea
              value={teks}
              onChange={(e) => {
                setTeks(e.target.value);
                setStatus(null);
              }}
              rows={8}
              aria-describedby="catatan-promo"
              className="w-full rounded-lg border border-garis bg-latar px-3 py-2.5 text-base font-normal text-teks focus:border-utama focus:outline-none"
            />
          </label>
          <p id="catatan-promo" className="-mt-1 text-sm text-teks-lembut">
            Teks disusun dari deskripsi yang sudah disimpan. Periksa sebelum dibagikan.
          </p>

          <div className="flex flex-wrap gap-3">
            <Tombol type="button" varian="garis" onClick={salin}>
              {status === "tersalin" ? "Tersalin" : "Salin teks"}
            </Tombol>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(teks)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-utama px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-utama-gelap"
            >
              Bagikan ke WhatsApp
            </a>
          </div>

          <p aria-live="polite" className="text-sm">
            {status === "tersalin" && <span className="text-harga">Teks promo tersalin.</span>}
            {status === "gagal" && (
              <span className="text-bahaya">
                Teks gagal disalin otomatis. Pilih teks di kotak di atas lalu salin manual.
              </span>
            )}
          </p>
        </>
      ) : (
        <p className="rounded-lg border border-garis bg-permukaan px-4 py-3 text-sm text-teks">
          Simpan deskripsi dulu sebelum membuat teks promo.
        </p>
      )}
    </section>
  );
}
