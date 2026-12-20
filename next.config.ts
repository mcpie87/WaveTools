import type { NextConfig } from "next";
const isProduction = process.env.NODE_ENV === 'production';
const repositoryName = 'WaveTools';

const nextConfig: NextConfig = {
  /* config options here */
  output: isProduction ? 'export' : undefined, // needed in order to deploy public folder
  basePath: isProduction ? `/${repositoryName}` : '',
  assetPrefix: isProduction ? `/${repositoryName}/` : '',
  trailingSlash: true,
  // reactStrictMode: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'raw.githubusercontent.com' },
      { protocol: 'https', hostname: 'git.encore.moe' }, // WW assets
    ],
  }
};

export default nextConfig;
