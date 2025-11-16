/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ✅ Allow image loading from external URLs (like Cloudinary, user uploads, etc.)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },

  // ✅ Environment variables (optional – can be accessed using process.env)
  env: {
    NEXT_PUBLIC_API_URL: "http://localhost:5000",
  },

  // ✅ Optional performance optimization
  experimental: {
    turbo: {
      rules: {},
    },
  },
};

export default nextConfig;
