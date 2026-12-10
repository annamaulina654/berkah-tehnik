// Aturan isian layanan (tabel `produk`). Dipakai form admin dan Server Action,
// supaya pilihan di form dan validasi di server selalu sama.

export const KATEGORI_LAYANAN = ["AC", "Elektronik besar", "Elektronik kecil", "Lainnya"];

export const IKON_LAYANAN = [
  { nilai: "/layanan/ac.svg", label: "AC" },
  { nilai: "/layanan/kulkas.svg", label: "Kulkas" },
  { nilai: "/layanan/mesin-cuci.svg", label: "Mesin cuci" },
  { nilai: "/layanan/dispenser.svg", label: "Dispenser" },
  { nilai: "/layanan/magic-com.svg", label: "Magic com" },
  { nilai: "/layanan/blender.svg", label: "Blender" },
  { nilai: "/layanan/kipas.svg", label: "Kipas" },
  { nilai: "/layanan/lainnya.svg", label: "Lainnya" },
];

const HARGA_MAKS = 1_000_000_000;

// Baca isian form apa adanya (string), supaya bisa dikembalikan ke form saat gagal.
export function bacaIsianLayanan(formData) {
  const ambil = (nama) => String(formData.get(nama) ?? "").trim();
  return {
    nama: ambil("nama"),
    kategori: ambil("kategori"),
    harga: ambil("harga"),
    deskripsi: ambil("deskripsi"),
    foto_url: ambil("foto_url"),
  };
}

// Kembalikan { error, baris }: error per kolom (kosong jika valid) dan baris siap disimpan.
// fotoUnggahanSah: true jika foto_url sudah dicek di server berasal dari bucket "layanan".
export function validasiIsianLayanan(nilai, { fotoUnggahanSah = false } = {}) {
  const error = {};

  if (nilai.nama.length < 2 || nilai.nama.length > 100) {
    error.nama = "Nama layanan wajib diisi, 2 sampai 100 karakter.";
  }
  if (!KATEGORI_LAYANAN.includes(nilai.kategori)) {
    error.kategori = "Pilih kategori layanan.";
  }

  const harga = nilai.harga === "" ? 0 : Number(nilai.harga);
  if (!/^\d+$/.test(nilai.harga || "0") || !Number.isSafeInteger(harga) || harga > HARGA_MAKS) {
    error.harga = "Harga harus angka bulat 0 atau lebih, tanpa titik atau koma.";
  }

  if (!nilai.deskripsi) {
    error.deskripsi = "Deskripsi layanan wajib diisi.";
  } else if (nilai.deskripsi.length > 1000) {
    error.deskripsi = "Deskripsi maksimal 1000 karakter.";
  }

  if (!fotoUnggahanSah && !IKON_LAYANAN.some((ikon) => ikon.nilai === nilai.foto_url)) {
    error.foto_url = "Pilih salah satu ikon layanan atau foto yang diunggah.";
  }

  return {
    error,
    baris: {
      nama: nilai.nama,
      kategori: nilai.kategori,
      harga,
      deskripsi: nilai.deskripsi,
      foto_url: nilai.foto_url,
    },
  };
}
