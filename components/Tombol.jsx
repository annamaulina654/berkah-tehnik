import Link from "next/link";

const gaya = {
  utama: "bg-utama text-white shadow-sm hover:bg-utama-gelap hover:shadow-md",
  garis:
    "border border-garis bg-latar text-teks hover:border-utama hover:text-utama hover:shadow-sm",
  bahaya: "border border-garis bg-latar text-bahaya hover:border-bahaya hover:shadow-sm",
};

const ukuranTombol = {
  normal: "rounded-lg px-4 py-2.5 text-sm font-semibold",
  kecil: "rounded-lg px-3 py-2 text-sm font-semibold",
  // Sama dengan tombol besar di beranda.
  besar: "min-h-12 rounded-xl px-[22px] text-[15px] font-bold",
};

export default function Tombol({
  href,
  varian = "utama",
  ukuran = "normal",
  className = "",
  children,
  ...props
}) {
  // min-h-11 = 44px, ukuran sentuh minimal di HP.
  const kelas = `inline-flex min-h-11 items-center justify-center gap-2 transition-[color,background-color,border-color,box-shadow] duration-200 ease-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-utama ${ukuranTombol[ukuran]} ${gaya[varian]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={kelas} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={kelas} {...props}>
      {children}
    </button>
  );
}
