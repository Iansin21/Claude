/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Permite servir imagenes locales optimizadas. Agrega dominios remotos aqui si llegas a usarlos.
    remotePatterns: [],
  },
};

export default nextConfig;
