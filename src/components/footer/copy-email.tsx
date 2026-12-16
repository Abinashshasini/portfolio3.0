'use client';
import { useEffect, useState } from 'react';
import classes from './style.module.scss';

/** Email as a mailto link, plus a one-click copy with a short "copied" state */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <span className={classes.emailRow}>
      <a href={`mailto:${email}`}>{email}</a>
      <button
        type="button"
        onClick={copy}
        className={`mono ${classes.copyBtn}`}
        data-copied={copied}
        aria-live="polite"
      >
        {copied ? 'copied ✓' : 'copy'}
      </button>
    </span>
  );
}
