/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      "/*": ["./public/data/blogdata.json"],
    },
  },
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/agency",
        permanent: true,
      },
    ];
  },
}

module.exports = nextConfig
