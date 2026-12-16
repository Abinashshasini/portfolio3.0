import type { MetadataRoute } from 'next';
import { posts } from '.velite';
import { SITE_URL } from '@/utils/site';

/** /sitemap.xml: home, the blog index and every post */
export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = posts.reduce(
    (latest, post) => (post.date > latest ? post.date : latest),
    posts[0]?.date ?? ''
  );

  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    {
      url: `${SITE_URL}/blogs`,
      ...(latestPost && { lastModified: new Date(latestPost) }),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
