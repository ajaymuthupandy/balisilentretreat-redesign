/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  // The dev-only "N" badge sat on top of the footer corner while previewing
  devIndicators: false,
};
export default nextConfig;
