/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath: process.env.NEXT_PUBLIC_PREFIX,
  // experimental: { images: { layoutRaw: true } }
}

module.exports = nextConfig
