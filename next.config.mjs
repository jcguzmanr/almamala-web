/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Direcciones de las dos propuestas de diciembre de 2026, ya compartidas en previews.
  redirects: async () => [
    { source: '/valle', destination: '/', permanent: false },
    { source: '/tienda', destination: '/#pedir', permanent: false },
  ],
  // Forzar recarga de CSS en desarrollo
  webpack: (config, { dev }) => {
    if (dev) {
      config.optimization = {
        ...config.optimization,
        moduleIds: 'deterministic',
      };
    }
    return config;
  },
};

export default nextConfig;

