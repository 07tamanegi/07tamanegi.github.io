/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig = {
  output: "export", // 静的書き出し（out/ に生成）
  basePath,
  trailingSlash: true,
  images: { unoptimized: true }, // GitHub Pages では画像最適化サーバーが使えない
  reactStrictMode: true,
};

export default nextConfig;
