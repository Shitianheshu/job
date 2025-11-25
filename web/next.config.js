/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Ignore pdfkit font files
      config.externals = config.externals || []
      config.externals.push({
        'canvas': 'canvas',
      })

      // Ignore .afm font files
      config.module = config.module || {}
      config.module.rules = config.module.rules || []
      config.module.rules.push({
        test: /\.afm$/,
        type: 'asset/resource',
      })
    }

    // Fallback for fs module
    config.resolve = config.resolve || {}
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    }

    return config
  },
}

module.exports = nextConfig
