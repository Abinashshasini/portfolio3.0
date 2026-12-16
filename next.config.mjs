import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Posts retired in the 2027 rewrite; old links land on the blog index */
const RETIRED_POSTS = [
  'advanced-react-patterns',
  'deep-dive-web-vitals',
  'deep-dive-web-vitals.mdX',
  'how-javascript-works',
  'how-the-internet-works',
];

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
  async redirects() {
    return RETIRED_POSTS.map((slug) => ({
      source: `/blogs/${slug}`,
      destination: '/blogs',
      permanent: true,
    }));
  },
};
export default nextConfig;
