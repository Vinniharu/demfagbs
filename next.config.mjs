/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/business-model', destination: '/investors', permanent: true },
      { source: '/impact', destination: '/investors', permanent: true },
    ];
  },
};

export default nextConfig;
