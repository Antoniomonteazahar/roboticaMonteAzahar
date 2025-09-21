import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [
      'picsum.photos',
      'storage.googleapis.com',
      'www.makeblock.com',
      'education.lego.com',
    ],
  },
};

export default nextConfig;
