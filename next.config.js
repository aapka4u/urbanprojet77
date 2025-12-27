/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Required for static export
  },
  trailingSlash: true,
  distDir: 'out',
  // Disable server-side features for static export
  reactStrictMode: true,
  swcMinify: true,
}

module.exports = nextConfig

