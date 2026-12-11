import Image from "next/image";
import Link from "next/link";
import FormLogin from "@/components/FormLogin";

export default function HalamanLogin() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-[18px] py-12"
      style={{
        background:
          "radial-gradient(800px 400px at 80% 0%, var(--color-utama-terang) 0%, transparent 60%), linear-gradient(160deg, var(--color-utama) 0%, var(--color-utama-gelap) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative flex w-full max-w-sm flex-col items-center gap-5">
        <div className="w-full rounded-[20px] border border-white/10 bg-latar p-7 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] sm:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <Image
              src="/logo-berkah-tehnik.png"
              alt="Logo Berkah Tehnik"
              width={56}
              height={56}
              priority
              className="h-14 w-14"
            />
            <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-utama">
              Masuk Admin Berkah Tehnik
            </h1>
            <p className="mt-1.5 text-sm text-teks-lembut">Khusus pemilik toko untuk mengelola layanan.</p>
          </div>
          <FormLogin />
        </div>

        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline focus-visible:outline-white"
        >
          <span aria-hidden="true">←</span> Kembali ke situs
        </Link>
      </div>
    </section>
  );
}
