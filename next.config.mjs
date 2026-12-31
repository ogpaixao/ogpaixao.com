/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // gera HTML estático em /out, pronto para a Hostinger
  trailingSlash: true, // /signal-ai/ -> signal-ai/index.html, sem precisar de regras de rewrite
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
