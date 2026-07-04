import type { NextConfig } from "next";

/** GitHub Pages 저장소 이름. 배포 빌드에만 basePath로 붙습니다. */
const repoName = "blog-exercise";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
};

export default nextConfig;
