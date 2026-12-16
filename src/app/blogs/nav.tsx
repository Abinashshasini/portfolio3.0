import Link from 'next/link';
import { IoArrowBack } from 'react-icons/io5';
import styles from './blogs.module.scss';

/** Top bar shared by the blog list and post pages (slides in via CSS) */
export default function BlogNav({
  backHref,
  backLabel,
}: {
  backHref: string;
  backLabel: string;
}) {
  return (
    <nav className={styles.nav}>
      <Link href={backHref} className={styles.backLink}>
        <IoArrowBack />
        <span>{backLabel}</span>
      </Link>
      <Link href="/blogs" className={styles.logo}>
        Engineering Logs
      </Link>
    </nav>
  );
}
