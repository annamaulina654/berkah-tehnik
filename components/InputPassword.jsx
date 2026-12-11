"use client";

import { useEffect, useId, useRef, useState } from "react";

// Kolom password dengan tombol lihat/sembunyikan. Gaya sama dengan Input.
// Semua props (name, id, autoComplete, required, minLength, aria-invalid,
// aria-describedby, ...) diteruskan ke <input>, jadi validasi dan pesan error tetap bekerja.
export default function InputPassword({ label, id, className = "", ...props }) {
  const idCadangan = useId();
  const idInput = id ?? idCadangan;
  const inputRef = useRef(null);
  const [terlihat, setTerlihat] = useState(false);

  // Setelah aksi form selesai, React mengosongkan form (form.reset()).
  // Saat itu password dikembalikan ke tersembunyi.
  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form) return;
    const sembunyikan = () => setTerlihat(false);
    form.addEventListener("reset", sembunyikan);
    return () => form.removeEventListener("reset", sembunyikan);
  }, []);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={idInput} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={idInput}
          type={terlihat ? "text" : "password"}
          className={`w-full rounded-lg border border-garis bg-latar py-2.5 pr-12 pl-3 text-base text-teks placeholder:text-teks-lembut focus:border-utama focus:outline-none aria-[invalid=true]:border-bahaya aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-bahaya/40 ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setTerlihat((t) => !t)}
          aria-label={terlihat ? "Sembunyikan password" : "Tampilkan password"}
          aria-pressed={terlihat}
          aria-controls={idInput}
          className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-teks-lembut transition-colors duration-200 hover:bg-permukaan hover:text-utama focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-utama"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            {terlihat ? (
              <>
                <path d="M3 3l18 18" />
                <path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-2.7 3.6M6.6 6.6C3.9 8.4 2.5 12 2.5 12s3.5 7 9.5 7a9.5 9.5 0 0 0 5.4-1.6" />
                <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
              </>
            ) : (
              <>
                <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
