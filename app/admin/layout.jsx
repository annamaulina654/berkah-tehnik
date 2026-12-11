import KerangkaAdmin from "@/components/KerangkaAdmin";

// Tata letak semua halaman /admin: bilah atas biru tua dan isi halaman di dalam Wadah.
// Hanya tampilan; pemeriksaan login tetap di proxy.js dan requireAdmin() di tiap halaman.
export default function LayoutAdmin({ children }) {
  return <KerangkaAdmin>{children}</KerangkaAdmin>;
}
