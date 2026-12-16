import { posts } from '.velite';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { IoArrowBack } from 'react-icons/io5';
import Reveal from '@/components/motion/reveal';
import { handleSplitPhrase } from '@/utils/split';
import BlogNav from '../nav';
import { formatDate, getReadTime } from '../utils';
import { pageMetadata, SITE_NAME, SITE_URL, toJsonLd } from '@/utils/site';
import styles from '../blogs.module.scss';

const getPost = (slug: string) => posts.find((post) => post.slug === slug);

/** SEO metadata per post */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: 'Post not found' };
  return pageMetadata({
    path: `/blogs/${post.slug}`,
    title: post.title,
    description: post.description,
    publishedTime: post.date,
  });
}

/** One static page per post, generated at build time */
export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

/**
 * Blog post: fully server-rendered. The article HTML comes from velite at
 * build time; only the title's letter reveal runs on the client.
 */
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blogs/${post.slug}`;
  const postJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
  };

  return (
    <article className={styles.blogPostContainer}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(postJsonLd) }}
      />
      <BlogNav backHref="/blogs" backLabel="Back to Blogs" />

      <header className={styles.postHeader}>
        <div className={styles.postHeaderMeta}>
          <span className={styles.postHeaderDate}>{formatDate(post.date)}</span>
          <span>{getReadTime(post.content)}</span>
        </div>
        <h1 className={styles.postHeaderTitle} aria-label={post.title}>
          {handleSplitPhrase(post.title, 'post_title')}
        </h1>
        <p className={styles.postHeaderDescription}>{post.description}</p>
      </header>

      <div
        className={styles.mdxContent}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <Link href="/blogs" className={styles.backToBlogs}>
        <IoArrowBack />
        <span>Back to all posts</span>
      </Link>

      <Reveal
        target="#post_title"
        preset="letters"
        scroll={false}
        vars={{ duration: 0.6, ease: 'power2.out', delay: 0.2, stagger: 0.015 }}
      />
    </article>
  );
}
