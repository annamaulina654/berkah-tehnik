// Notifikasi setelah redirect, lewat query ?notif=<kunci>.
// Hanya kunci di daftar ini yang ditampilkan; teks dari URL tidak pernah ditampilkan.
export const NOTIFIKASI = {
  "layanan-ditambah": { jenis: "berhasil", pesan: "Layanan berhasil ditambahkan." },
  "layanan-diubah": { jenis: "berhasil", pesan: "Perubahan layanan tersimpan." },
  "permintaan-dicatat": { jenis: "berhasil", pesan: "Permintaan berhasil dicatat." },
  "berhasil-masuk": { jenis: "berhasil", pesan: "Berhasil masuk." },
  "berhasil-keluar": { jenis: "info", pesan: "Anda sudah keluar." },
};

// Toast gagal yang menyertai pesan error per kolom.
export const PESAN_PERIKSA_ISIAN = "Periksa kembali isian yang ditandai.";

export function ambilNotifikasi(kunci) {
  return Object.hasOwn(NOTIFIKASI, kunci) ? NOTIFIKASI[kunci] : null;
}
