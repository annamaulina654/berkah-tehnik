"use client";

import { useActionState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";
import { masuk } from "@/app/admin/actions";

// Form login admin. Hanya mengirim data ke Server Action `masuk`;
// Supabase dipanggil di server, bukan di sini.
export default function FormLogin() {
  const [state, kirim, sedangProses] = useActionState(masuk, null);

  return (
    <form action={kirim} className="flex flex-col gap-4">
      <Input label="Email" name="email" type="email" autoComplete="email" required />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      {state?.pesan && (
        <p role="alert" className="text-sm font-semibold text-bahaya">
          {state.pesan}
        </p>
      )}
      <Tombol type="submit" disabled={sedangProses} className="disabled:cursor-not-allowed disabled:opacity-70">
        {sedangProses ? "Memproses..." : "Masuk"}
      </Tombol>
    </form>
  );
}
