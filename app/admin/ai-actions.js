"use server";

import { requireAdmin } from "@/lib/supabase/admin";
import { KATEGORI_LAYANAN } from "@/lib/layanan";

const BATAS_WAKTU_MS = 15_000;
const PANJANG_MAKS = 600;
const PESAN_GAGAL = "Draf gagal dibuat. Coba lagi atau tulis deskripsi secara manual.";

function buatInstruksi(nama, kategori) {
  return [
    `Tulis deskripsi 2-3 kalimat dalam bahasa Indonesia yang sopan dan sederhana untuk layanan "${nama}" kategori "${kategori}" dari Berkah Tehnik, jasa pasang AC dan servis elektronik rumah tangga di Bangkalan dan Surabaya.`,
    "HANYA pakai fakta di atas.",
    "Jangan menyebut harga, diskon, lama pengerjaan, garansi dengan angka, sertifikat, atau janji lain.",
    `Jangan menulis nama kategori secara harfiah (misalnya "kategori ${kategori.toLowerCase()}"); kategori hanya sebagai konteks.`,
    'Jangan memakai klaim seperti "berpengalaman", "profesional", atau "terpercaya".',
    "Boleh menyebut bahwa teknisi datang ke lokasi atau barang dibawa ke tempat servis sesuai kesepakatan.",
    `Maksimal ${PANJANG_MAKS} karakter, tanpa emoji, tanpa format markdown, langsung isi deskripsinya saja.`,
  ].join(" ");
}

// Rapikan jawaban model: buang markdown dan emoji, satukan spasi, potong di batas kalimat.
function rapikanDraf(teks) {
  let hasil = teks
    .replace(/[*_#`>~]/g, "")
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/\s+/g, " ")
    .trim();

  if (hasil.length > PANJANG_MAKS) {
    const potong = hasil.slice(0, PANJANG_MAKS);
    const akhirKalimat = potong.lastIndexOf(".");
    hasil = akhirKalimat > 0 ? potong.slice(0, akhirKalimat + 1) : potong.trim();
  }
  return hasil;
}

// US-14: buat draf deskripsi layanan dengan Gemini, dipanggil dari server.
// Draf hanya dikembalikan ke form; tidak disimpan ke database.
export async function buatDrafDeskripsi(formData) {
  // Cek login di server sebelum apa pun; tidak login -> redirect ke /admin/login.
  await requireAdmin();

  const nama = String(formData.get("nama") ?? "").trim();
  const kategori = String(formData.get("kategori") ?? "").trim();

  if (nama.length < 2 || nama.length > 100) {
    return { pesan: "Isi nama layanan dulu (2 sampai 100 karakter) sebelum membuat draf." };
  }
  if (!KATEGORI_LAYANAN.includes(kategori)) {
    return { pesan: "Pilih kategori layanan dulu sebelum membuat draf." };
  }

  const kunci = process.env.GEMINI_API_KEY;
  if (!kunci) {
    return { pesan: "Fitur AI belum diatur. Tulis deskripsi secara manual." };
  }
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  const pengendali = new AbortController();
  const timer = setTimeout(() => pengendali.abort(), BATAS_WAKTU_MS);

  try {
    const respons = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": kunci },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: buatInstruksi(nama, kategori) }] }],
        }),
        signal: pengendali.signal,
        cache: "no-store",
      }
    );

    if (respons.status === 429) {
      return { pesan: "Kuota AI sedang habis. Coba lagi nanti atau tulis deskripsi secara manual." };
    }
    if (!respons.ok) {
      // Catat status saja; isi error mentah dan kunci tidak ditampilkan.
      console.error("Gemini menolak permintaan, status:", respons.status);
      return { pesan: PESAN_GAGAL };
    }

    const data = await respons.json();
    const teks = (data.candidates?.[0]?.content?.parts ?? [])
      .map((bagian) => bagian.text ?? "")
      .join("");
    const draf = rapikanDraf(teks);

    if (!draf) {
      console.error("Gemini tidak mengembalikan teks, finishReason:", data.candidates?.[0]?.finishReason);
      return { pesan: PESAN_GAGAL };
    }
    return { draf };
  } catch (err) {
    if (err.name === "AbortError") {
      return { pesan: "AI terlalu lama menjawab (lebih dari 15 detik). Coba lagi atau tulis manual." };
    }
    console.error("Gemini gagal dihubungi:", err.message);
    return { pesan: PESAN_GAGAL };
  } finally {
    clearTimeout(timer);
  }
}
