/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath: '/hellcats',
  experimental: { images: { layoutRaw: true } }
}

module.exports = nextConfig
