"use client";

import { useEffect } from "react";

// Daftarkan /sw.js (US-13) hanya jika browser mendukung service worker.
export default function DaftarServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch((err) => console.error("Service worker gagal didaftarkan:", err));
  }, []);

  return null;
}
