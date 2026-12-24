/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.microcms-assets.io',
      },
    ],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30日キャッシュ
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // series は photos に統合したため、旧URLを photos へリダイレクトする
  async redirects() {
    return [
      {
        source: '/series',
        destination: '/photos',
        permanent: true,
      },
      {
        source: '/series/:category',
        destination: '/photos/:category',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
