"use client";

import { usePathname } from "next/navigation";

// Menampilkan isinya hanya di halaman publik; di /admin (termasuk /admin/login) disembunyikan.
// Dipakai di app/layout.jsx untuk header dan footer situs.
export default function HanyaPublik({ children }) {
  const path = usePathname() ?? "";
  if (path === "/admin" || path.startsWith("/admin/")) return null;
  return children;
}
