import NavAdminKlien from "@/components/NavAdminKlien";
import { requireAdmin } from "@/lib/supabase/admin";

// Menu admin. Jumlah permintaan "menunggu" dihitung di server dengan sesi admin
// dari requireAdmin() (bukan secret key), jadi RLS tetap berlaku.
export default async function NavAdmin() {
  const { supabase } = await requireAdmin();

  let jumlahMenunggu = 0;
  try {
    const { count, error } = await supabase
      .from("permintaan_servis")
      .select("id", { count: "exact", head: true })
      .eq("status", "menunggu");
    if (error) throw new Error(error.message);
    jumlahMenunggu = count ?? 0;
  } catch (err) {
    // Badge hanya pelengkap: jika gagal dihitung, badge tidak ditampilkan.
    console.error("Gagal menghitung permintaan menunggu:", err.message);
  }

  return <NavAdminKlien jumlahMenunggu={jumlahMenunggu} />;
}
