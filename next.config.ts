import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'quirkies-images.s3.ap-southeast-2.amazonaws.com' },
      { protocol: 'https', hostname: 'ipfs.io' },
      { protocol: 'https', hostname: 'dq020ns8dls8j.cloudfront.net' },
      { protocol: 'https', hostname: 'i2c.seadn.io' },
      { protocol: 'https', hostname: 'i.seadn.io' },
    ],
  },
};

export default nextConfig;
