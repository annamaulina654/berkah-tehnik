"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ikon = {
  ringkasan: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  permintaan: (
    <>
      <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z" />
      <path d="M16 5h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2" />
      <path d="M9 12h6M9 16h4" />
    </>
  ),
  layanan: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.2-.6-.6-2.2 2.2-2.6Z" />
  ),
  laporan: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  password: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
};

const menu = [
  { href: "/admin/ringkasan", label: "Ringkasan", ikon: "ringkasan", cocok: (p) => p.startsWith("/admin/ringkasan") },
  { href: "/admin/permintaan", label: "Permintaan", ikon: "permintaan", cocok: (p) => p.startsWith("/admin/permintaan") },
  { href: "/admin", label: "Layanan", ikon: "layanan", cocok: (p) => p === "/admin" || p.startsWith("/admin/produk") },
  { href: "/admin/laporan", label: "Laporan", ikon: "laporan", cocok: (p) => p.startsWith("/admin/laporan") },
  { href: "/admin/password", label: "Ganti password", labelPendek: "Password", ikon: "password", cocok: (p) => p.startsWith("/admin/password") },
];

function Ikon({ nama, className }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {ikon[nama]}
    </svg>
  );
}

function Badge({ jumlah, className = "" }) {
  return (
    <span className={`inline-flex min-w-5 items-center justify-center rounded-full bg-bahaya px-1.5 text-[11px] leading-5 font-bold text-white ${className}`}>
      {jumlah > 99 ? "99+" : jumlah}
    </span>
  );
}

// Desktop: tab tepat di bawah bilah atas. HP: menu tetap di bawah layar.
export default function NavAdminKlien({ jumlahMenunggu }) {
  const path = usePathname() ?? "";

  const daftar = menu.map((m) => ({
    ...m,
    aktif: m.cocok(path),
    badge: m.ikon === "permintaan" && jumlahMenunggu > 0 ? jumlahMenunggu : 0,
  }));

  return (
    <>
      <nav aria-label="Menu admin" className="-mt-8 mb-2 hidden border-b border-garis md:block print:hidden">
        <ul className="flex gap-1">
          {daftar.map((m) => (
            <li key={m.href}>
              <Link
                href={m.href}
                aria-current={m.aktif ? "page" : undefined}
                className={`-mb-px inline-flex h-12 items-center gap-2 border-b-2 px-3 text-sm font-semibold transition-colors duration-200 ${
                  m.aktif
                    ? "border-aksen text-utama"
                    : "border-transparent text-teks-lembut hover:border-garis hover:text-utama"
                }`}
              >
                <Ikon nama={m.ikon} className="h-[18px] w-[18px]" />
                {m.label}
                {m.badge > 0 && (
                  <>
                    <Badge jumlah={m.badge} />
                    <span className="sr-only"> permintaan menunggu</span>
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav
        aria-label="Menu admin"
        className="fixed inset-x-0 bottom-0 z-40 print:hidden border-t border-garis bg-latar/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(11_46_89/0.08)] supports-[backdrop-filter]:bg-latar/85 supports-[backdrop-filter]:backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-5">
          {daftar.map((m) => (
            <li key={m.href}>
              <Link
                href={m.href}
                aria-current={m.aktif ? "page" : undefined}
                className={`relative flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[10.5px] leading-tight font-semibold transition-colors duration-200 ${
                  m.aktif ? "text-utama" : "text-teks-lembut hover:text-utama"
                }`}
              >
                {m.aktif && (
                  <span aria-hidden="true" className="absolute top-0 h-[3px] w-10 rounded-b-full bg-aksen" />
                )}
                <span className="relative">
                  <Ikon nama={m.ikon} className="h-6 w-6" />
                  {m.badge > 0 && <Badge jumlah={m.badge} className="absolute -top-1.5 -right-3" />}
                </span>
                {m.labelPendek ?? m.label}
                {m.badge > 0 && <span className="sr-only">, {m.badge} permintaan menunggu</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
