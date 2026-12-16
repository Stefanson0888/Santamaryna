/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  experimental: {
    // Шрифти для листівок мають потрапити на сервер Vercel разом з кодом
    outputFileTracingIncludes: {
      '/api/card': ['./src/assets/fonts/**'],
    },
  },
}
module.exports = nextConfig
