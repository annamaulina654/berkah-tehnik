// Aturan dan label permintaan servis, dipakai form pengunjung (/ajukan) dan halaman admin.
// Batas di sini mengikuti check constraint di docs/permintaan-servis.sql.

export const LABEL_STATUS = {
  menunggu: "Menunggu Konfirmasi",
  dikonfirmasi: "Dikonfirmasi",
  dijadwalkan: "Dijadwalkan",
  dikerjakan: "Dalam Pengerjaan",
  selesai: "Selesai",
  dibatalkan: "Dibatalkan",
};

export const LABEL_METODE = {
  kunjungan: "Teknisi datang",
  dibawa: "Dibawa ke tempat servis",
  konsultasi: "Konsultasi dulu",
};

export const LABEL_SUMBER = {
  website: "Website",
  whatsapp: "WhatsApp",
  telepon: "Telepon",
  datang_langsung: "Datang langsung",
};

export const STATUS = Object.keys(LABEL_STATUS);
export const METODE = Object.keys(LABEL_METODE);
// Sumber yang bisa dipilih admin saat mencatat manual (website hanya dari form /ajukan).
export const SUMBER_MANUAL = ["whatsapp", "telepon", "datang_langsung"];

// 0857-1234 5678 / 62857... / +62857... -> +62857...; null jika tidak valid.
export function normalkanNomor(mentah) {
  let nomor = mentah.replace(/[\s.-]/g, "");
  if (nomor.startsWith("08")) nomor = "+62" + nomor.slice(1);
  else if (nomor.startsWith("628")) nomor = "+" + nomor;
  return /^\+62[0-9]{8,13}$/.test(nomor) ? nomor : null;
}

export function ambilTeks(formData, nama) {
  return String(formData.get(nama) ?? "").trim();
}

export function idValid(id) {
  return /^[1-9]\d{0,17}$/.test(String(id ?? ""));
}

// Pesan error alamat, atau null jika alamat boleh dipakai untuk metode itu.
export function periksaAlamat(alamat, metode) {
  if (alamat.length > 300) return "Alamat maksimal 300 karakter.";
  if (metode === "kunjungan" && alamat.length < 5) {
    return "Alamat wajib diisi jika teknisi datang ke lokasi.";
  }
  return null;
}

export function bacaIsianPermintaan(formData) {
  return {
    nama: ambilTeks(formData, "nama"),
    telepon: ambilTeks(formData, "telepon"),
    layanan_id: ambilTeks(formData, "layanan_id"),
    jenis_barang: ambilTeks(formData, "jenis_barang"),
    merek: ambilTeks(formData, "merek"),
    keluhan: ambilTeks(formData, "keluhan"),
    metode: ambilTeks(formData, "metode"),
    alamat: ambilTeks(formData, "alamat"),
  };
}

// Mengembalikan { error, telepon }: error berisi pesan per kolom (kosong jika valid),
// telepon adalah nomor yang sudah dinormalkan.
export function validasiIsianPermintaan(nilai) {
  const error = {};
  if (nilai.nama.length < 2 || nilai.nama.length > 100) {
    error.nama = "Isi nama 2 sampai 100 karakter.";
  }
  const telepon = normalkanNomor(nilai.telepon);
  if (!nilai.telepon) {
    error.telepon = "Isi nomor WhatsApp Anda.";
  } else if (!telepon) {
    error.telepon = "Nomor WhatsApp tidak valid. Contoh yang benar: 0857 1234 5678.";
  }
  if (!idValid(nilai.layanan_id)) {
    error.layanan_id = "Pilih layanan yang dibutuhkan.";
  }
  if (nilai.jenis_barang.length < 2 || nilai.jenis_barang.length > 100) {
    error.jenis_barang = "Isi jenis barang 2 sampai 100 karakter, contoh: AC 1 PK.";
  }
  if (nilai.merek.length > 100) {
    error.merek = "Merek/tipe maksimal 100 karakter.";
  }
  if (nilai.keluhan.length < 5 || nilai.keluhan.length > 1000) {
    error.keluhan = "Ceritakan keluhan 5 sampai 1000 karakter.";
  }
  if (!METODE.includes(nilai.metode)) {
    error.metode = "Pilih metode pelayanan.";
  }
  const errorAlamat = periksaAlamat(nilai.alamat, nilai.metode);
  if (errorAlamat) error.alamat = errorAlamat;

  return { error, telepon };
}

// Baris siap insert (tanpa sumber dan status).
export function barisPermintaan(nilai, telepon) {
  return {
    layanan_id: Number(nilai.layanan_id),
    nama: nilai.nama,
    telepon,
    jenis_barang: nilai.jenis_barang,
    merek: nilai.merek || null,
    keluhan: nilai.keluhan,
    metode: nilai.metode,
    alamat: nilai.alamat || null,
  };
}

// Tanggal dan jam dalam WIB (server Vercel memakai UTC).
export function formatTanggal(iso) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}
