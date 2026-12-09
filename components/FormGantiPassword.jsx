"use client";

import { useActionState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { gantiPassword } from "@/app/admin/actions";

// Form ganti password. Hanya mengirim data ke Server Action `gantiPassword`;
// Supabase dipanggil di server, bukan di sini. Isian dikosongkan otomatis setelah dikirim.
export default function FormGantiPassword() {
  const [state, kirim, sedangProses] = useActionState(gantiPassword, null);

  return (
    <form action={kirim} className="flex max-w-sm flex-col gap-4">
      <Input
        label="Password baru"
        name="password_baru"
        type="password"
        autoComplete="new-password"
        required
      />
      <Input
        label="Ulangi password baru"
        name="konfirmasi_password"
        type="password"
        autoComplete="new-password"
        required
      />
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
        {sedangProses ? "Memproses..." : "Simpan password"}
      </Tombol>
    </form>
  );
}
