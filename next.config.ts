import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
<<<<<<< HEAD
    ],
  },
  allowedDevOrigins: ["192.168.1.3"],
  turbopack: {
    root: "/Users/karim/final ecommerce inshallah",
  },
=======
      {
        protocol: "http",
        hostname: "localhost",
        port: "5141",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "localhost",
        port: "7275",
        pathname: "/**",
      },
    ],
  },
  allowedDevOrigins: ["192.168.1.3"],
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
};

export default nextConfig;
