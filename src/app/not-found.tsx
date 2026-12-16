import type { Metadata } from 'next';
import Link from 'next/link';
import { navItems } from '@/utils';
import styles from './not-found.module.scss';

export const metadata: Metadata = {
  title: 'Page not found',
};

/**
 * 404, in the site's own style: a big League Gothic number behind the
 * message, a way home, a way to the logs, and the main sections.
 */
export default function NotFound() {
  return (
    <main className={`section-padding ${styles.container}`}>
      <span className={styles.number} aria-hidden="true">
        404
      </span>

      <div className={styles.content}>
        <p className={`mono ${styles.eyebrow}`}>( error 404 · page not found )</p>
        <h1 className={styles.heading}>This page took a different route /</h1>
        <p className={styles.lede}>
          The link might be old, or the page has moved. The work and the logs
          are one click away.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            ← Back home
          </Link>
          <Link href="/blogs" className={styles.secondary}>
            Read the logs ↗
          </Link>
        </div>
      </div>

      <nav aria-label="Sections" className={styles.sections}>
        <p className="mono">( or jump to )</p>
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <Link href={item.href}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
