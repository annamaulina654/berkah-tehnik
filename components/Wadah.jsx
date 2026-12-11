// Pembatas lebar konten: maksimal 1200px di tengah, jarak tepi 18px di HP dan 24px di layar lebar.
// Bagian yang ingin lebar penuh (misalnya hero beranda) cukup tidak dibungkus Wadah,
// lalu isinya saja yang dibungkus.
export default function Wadah({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1200px] px-[18px] sm:px-6 ${className}`} {...props}>
      {children}
    </Tag>
  );
}
