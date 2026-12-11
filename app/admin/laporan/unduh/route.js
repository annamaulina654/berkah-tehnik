import { requireAdmin } from "@/lib/supabase/admin";
import { ambilPermintaanPeriode, bacaPeriode, buatCsv } from "@/lib/laporan";

// Unduh laporan permintaan (CSV). Login diperiksa lebih dulu: tidak login ->
// requireAdmin() mengarahkan ke /admin/login. Data diambil dengan sesi admin.
export async function GET(request) {
  const { supabase } = await requireAdmin();

  const periode = bacaPeriode(new URL(request.url).searchParams.get("periode"));

  let daftar;
  try {
    daftar = await ambilPermintaanPeriode(supabase, periode);
  } catch (err) {
    console.error("Laporan CSV gagal dibuat:", err.message);
    return new Response("Laporan gagal dibuat. Coba lagi beberapa saat lagi.", {
      status: 500,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  return new Response(buatCsv(daftar), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="laporan-berkah-tehnik-${periode.kunci}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
