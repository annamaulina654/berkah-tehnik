// Pemeriksaan foto layanan di server (US-29) dan pembantu bucket "layanan".
// Hanya dipakai dari Server Action: membaca SUPABASE_URL dari environment server.

export const BUCKET_FOTO = "layanan";
export const UKURAN_MAKS_FOTO = 3 * 1024 * 1024; // 3 MB, sama dengan batas bucket

const TIPE_FOTO = {
  "image/jpeg": { ekstensi: "jpg", cocok: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": {
    ekstensi: "png",
    cocok: (b) => [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((x, i) => b[i] === x),
  },
  "image/webp": {
    ekstensi: "webp",
    cocok: (b) => teksAscii(b, 0, 4) === "RIFF" && teksAscii(b, 8, 12) === "WEBP",
  },
};

function teksAscii(bytes, awal, akhir) {
  return String.fromCharCode(...bytes.slice(awal, akhir));
}

// Kembalikan { error } jika tidak lolos, atau { bytes, tipe, ekstensi } jika lolos.
export async function periksaFotoLayanan(file) {
  if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
    return { error: "Pilih file foto dulu." };
  }
  if (file.size > UKURAN_MAKS_FOTO) {
    return { error: "Ukuran foto lebih dari 3 MB. Kecilkan dulu lalu unggah lagi." };
  }

  const aturan = TIPE_FOTO[file.type];
  if (!aturan) {
    return { error: "Format foto harus JPG, PNG, atau WebP." };
  }

  // Tipe dari browser bisa dipalsukan (misalnya PDF diganti nama .jpg), jadi cek byte awal file.
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.length < 12 || !aturan.cocok(bytes)) {
    return { error: "Isi file bukan foto JPG, PNG, atau WebP yang valid. Pilih file foto lain." };
  }

  return { bytes, tipe: file.type, ekstensi: aturan.ekstensi };
}

// Path file di bucket "layanan" jika url adalah foto unggahan proyek ini, selain itu null.
// Ikon bawaan (/layanan/*.svg) bukan dari bucket, jadi hasilnya null dan tidak pernah dihapus.
export function pathFotoLayanan(url) {
  const dasar = String(process.env.SUPABASE_URL ?? "").replace(/\/+$/, "");
  if (!dasar || typeof url !== "string") return null;

  const awalan = `${dasar}/storage/v1/object/public/${BUCKET_FOTO}/`;
  if (!url.startsWith(awalan)) return null;

  const path = url.slice(awalan.length);
  return /^[1-9]\d*\/\d+\.(jpg|png|webp)$/.test(path) ? path : null;
}
