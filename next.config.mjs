/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The printed flyer carries this address, so keep it forwarding to the official one (site.url in lib/site.js).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'demfagbs-v3ht.vercel.app' }],
        destination: 'https://demfagbs.vercel.app/:path*',
        permanent: true,
      },
      { source: '/business-model', destination: '/investors', permanent: true },
      { source: '/impact', destination: '/investors', permanent: true },
    ];
  },
};

export default nextConfig;
