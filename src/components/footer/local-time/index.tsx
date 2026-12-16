'use client';
import { useSyncExternalStore } from 'react';

const format = () =>
  new Date().toLocaleString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  });

/** Re-read the clock every 30 s; minute precision is all it shows */
const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, 30_000);
  return () => clearInterval(id);
};

/**
 * Live Bangalore time. Empty on the server: the page is prerendered at build
 * time, so a server value would be frozen at the build's clock.
 */
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, format, () => '');
  return <span suppressHydrationWarning>{time}</span>;
}
