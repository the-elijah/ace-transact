/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // Keep the number of parallel workers low so builds fit within
    // memory-constrained CI / container environments (defaults to nproc - 1).
    cpus: 2,
  },
}

export default nextConfig
