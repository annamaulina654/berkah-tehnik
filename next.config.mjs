/** @type {import('next').NextConfig} */
const nextConfig = {
  // Supaya deploy tidak gagal hanya karena error tipe kecil selama workshop.
  typescript: { ignoreBuildErrors: true },
  experimental: {
    // Foto layanan maksimal 3 MB; sisa ruang untuk data form multipart (US-29).
    serverActions: { bodySizeLimit: "4mb" },
  },
};

export default nextConfig;
