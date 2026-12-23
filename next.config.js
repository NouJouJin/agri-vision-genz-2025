/** @type {import('next').NextConfig} */
const isPagesBuild = process.env.CF_PAGES === '1'

const nextConfig = {
  ...(isPagesBuild ? { output: 'export' } : {}),
  images: {
    unoptimized: isPagesBuild,
    domains: ['img.youtube.com', 'i.ytimg.com', 'metagri-labo.com'],
  },
}

module.exports = nextConfig
