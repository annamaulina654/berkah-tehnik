import { redirect } from "next/navigation";
import { buatSupabaseSesi } from "@/lib/supabase/sesi";

// Pastikan yang memanggil adalah admin yang sudah login.
// Dipakai di awal setiap Server Action dan halaman admin yang butuh login.
// Tidak login -> langsung diarahkan ke /admin/login.
export async function requireAdmin() {
  const supabase = await buatSupabaseSesi();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return { supabase, user };
}
