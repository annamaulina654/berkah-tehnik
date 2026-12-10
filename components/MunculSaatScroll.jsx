"use client";

import { useEffect, useRef, useState } from "react";

// Membungkus konten supaya muncul halus (fade + geser naik) saat pertama kali masuk layar.
// Animasinya diatur kelas .muncul-saat-scroll di app/globals.css.
export default function MunculSaatScroll({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);
  const [terlihat, setTerlihat] = useState(false);

  useEffect(() => {
    const elemen = ref.current;
    if (!elemen) return;

    // Browser lama tanpa IntersectionObserver: langsung tampilkan.
    if (typeof IntersectionObserver === "undefined") {
      setTerlihat(true);
      return;
    }

    const pengamat = new IntersectionObserver(
      (entri) => {
        if (entri.some((e) => e.isIntersecting)) {
          setTerlihat(true);
          pengamat.disconnect(); // cukup sekali
        }
      },
      { threshold: 0.15 }
    );
    pengamat.observe(elemen);
    return () => pengamat.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-terlihat={terlihat ? "true" : "false"}
      className={`muncul-saat-scroll ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
