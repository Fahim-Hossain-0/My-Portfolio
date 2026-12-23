/** @type {import('next').NextConfig} */
const nextConfig = {
<<<<<<< HEAD
  images: {
    unoptimized: true,
  },
=======
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
>>>>>>> ef5142186a6c793741e2c7d0d369de6fa603e7b5
};

export default nextConfig;
