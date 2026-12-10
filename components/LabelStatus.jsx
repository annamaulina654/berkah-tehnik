import { LABEL_STATUS } from "@/lib/permintaan";

// Warna per status agar mudah dibedakan, terutama "Menunggu Konfirmasi".
const WARNA_STATUS = {
  menunggu: "bg-amber-100 text-amber-900",
  dikonfirmasi: "bg-blue-100 text-blue-900",
  dijadwalkan: "bg-harga-latar text-harga",
  dikerjakan: "bg-purple-100 text-purple-900",
  selesai: "bg-green-100 text-green-900",
  dibatalkan: "bg-slate-200 text-slate-700",
};

export default function LabelStatus({ status }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold ${
        WARNA_STATUS[status] ?? "bg-permukaan text-teks"
      }`}
    >
      {LABEL_STATUS[status] ?? status}
    </span>
  );
}
