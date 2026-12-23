/** @type {import('next').NextConfig} */
const nextConfig = {
  // The scroll/WebGL engine mounts once; strict-mode double effects would boot it twice in dev.
  reactStrictMode: false,
  images: { unoptimized: true }
};
export default nextConfig;
