import { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { IoArrowForward } from 'react-icons/io5';
import { posts } from '.velite';
import { handleSplitPhrase } from '@/utils/split';
import BlogNav from './nav';
import { formatDate, getReadTime } from './utils';
import { BLOG_DESCRIPTION, BLOG_TITLE, pageMetadata } from '@/utils/site';
import styles from './blogs.module.scss';

export const metadata: Metadata = pageMetadata({
  path: '/blogs',
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
});

/** Newest first */
const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

/**
 * Blog index: a server component, so post content never ships to the browser.
 * No client JavaScript of its own: the title's letter reveal is pure CSS.
 */
export default function BlogList() {
  return (
    <div className={styles.blogListContainer}>
      <BlogNav backHref="/" backLabel="Back to Portfolio" />

      <section className={styles.heroSection}>
        <h1 className={styles.heroTitle} aria-label="Engineering Logs">
          {handleSplitPhrase('Engineering Logs', 'blog_hero_title')}
        </h1>
        <p className={styles.heroDescription}>
          Thoughts, experiments, and insights from my journey as a software
          engineer. Deep dives into web technologies, architecture patterns, and
          the occasional debugging war story.
        </p>
      </section>

      <div className={styles.postsGrid}>
        {sortedPosts.map((post, index) => (
          <Link
            key={post.slug}
            href={`/blogs/${post.slug}`}
            className={styles.postCard}
            style={{ '--i': index } as CSSProperties}
          >
            <IoArrowForward className={styles.postArrow} />
            <div className={styles.postMeta}>
              <span className={styles.postDate}>{formatDate(post.date)}</span>
              <span className={styles.postReadTime}>
                {getReadTime(post.content)}
              </span>
            </div>
            <h2 className={styles.postTitle}>{post.title}</h2>
            <p className={styles.postDescription}>{post.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
