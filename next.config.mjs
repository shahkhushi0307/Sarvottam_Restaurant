/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Next 16 blocks dev assets for non-localhost origins; allow IP testing.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    // The gallery ships with SVG illustrations until real photos are added.
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
