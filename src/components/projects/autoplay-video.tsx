'use client';
import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import classes from './style.module.scss';

type Props = {
  src: string;
  poster: string;
  label: string;
};

/**
 * Product demo video: muted loop that only downloads and plays while on
 * screen and not covered by the next stacked card, and pauses otherwise. Users who prefer reduced motion
 * get the poster with native controls instead of autoplay.
 */
export default function AutoplayVideo({ src, poster, label }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // A card covered by the next one in the stack stays paused
        const covered = video.closest('[data-covered="true"]');
        if (entry.isIntersecting && !covered) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div className={classes.videoFrame}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        controls={reduceMotion}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span className={`mono ${classes.videoBadge}`} data-playing={playing}>
        <span className="live-dot" aria-hidden="true" />
        {playing ? 'playing' : 'demo'}
      </span>
    </div>
  );
}
