import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Pin the root to this project so Turbopack doesn't pick up the
    // stray lockfiles in the home directory.
    root: __dirname,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Project media is moving to Cloudinary.
    remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
  },
};
export default nextConfig;
