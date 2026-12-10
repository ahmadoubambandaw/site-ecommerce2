/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Les visuels produits sont des fichiers locaux dans public/products/.
   * Aucun domaine distant n'est necessaire.
   */
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
