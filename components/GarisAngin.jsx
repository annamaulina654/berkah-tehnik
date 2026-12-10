// Hiasan garis angin AC untuk hero. Murni dekorasi: disembunyikan dari pembaca layar.
// Animasi "hembus" mati otomatis jika pengguna memilih reduced motion (lihat globals.css).
export default function GarisAngin({ className = "" }) {
  const garis = [
    { d: "M10 30 C 60 18, 110 42, 170 30", jeda: "0s" },
    { d: "M30 62 C 80 50, 130 74, 190 62", jeda: "0.6s" },
    { d: "M0 94 C 50 82, 100 106, 150 94", jeda: "1.2s" },
  ];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 120"
      fill="none"
      className={`pointer-events-none text-aksen ${className}`}
    >
      {garis.map((g) => (
        <path
          key={g.d}
          d={g.d}
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-hembus"
          style={{ animationDelay: g.jeda }}
        />
      ))}
    </svg>
  );
}
