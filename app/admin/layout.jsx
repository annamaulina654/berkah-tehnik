import Wadah from "@/components/Wadah";

// Semua halaman admin dibungkus Wadah supaya lebar dan jarak tepinya tetap seperti sebelumnya.
// Hanya tata letak; pemeriksaan login tetap di masing-masing halaman dan proxy.js.
export default function LayoutAdmin({ children }) {
  return <Wadah>{children}</Wadah>;
}
