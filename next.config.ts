import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'unpkg.com' },
    ],
  },
  webpack: (config) => {
    config.externals = config.externals || []
    return config
  },
}

export default nextConfig
