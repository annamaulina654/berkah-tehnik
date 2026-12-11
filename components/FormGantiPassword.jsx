"use client";

import { useActionState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { useToastHasil } from "@/components/Toast";
import { gantiPassword } from "@/app/admin/actions";

// Form ganti password. Hanya mengirim data ke Server Action `gantiPassword`;
// Supabase dipanggil di server, bukan di sini. Isian dikosongkan otomatis setelah dikirim.
export default function FormGantiPassword() {
  const [state, kirim, sedangProses] = useActionState(gantiPassword, null);
  useToastHasil(state);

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
