import Link from "next/link";
import Wadah from "@/components/Wadah";

// Pita judul biru tua lebar penuh (gaya hero beranda) berisi breadcrumb dan judul halaman.
// `jejak`: [{ label, href }]; item terakhir tanpa href dianggap halaman saat ini.
export default function PitaJudul({ jejak, judul, children }) {
  return (
    <section
      className="relative overflow-hidden pt-8 pb-20 text-white sm:pt-12 sm:pb-24"
      style={{
        background:
          "radial-gradient(900px 400px at 85% 0%, var(--color-utama-terang) 0%, transparent 60%), linear-gradient(135deg, var(--color-utama) 0%, var(--color-utama-gelap) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <Wadah className="relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/75">
            {jejak.map((item, i) => (
              <li key={item.label} className="flex min-w-0 items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-white">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-3xl text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
          {judul}
        </h1>
        {children}
      </Wadah>
    </section>
  );
}
