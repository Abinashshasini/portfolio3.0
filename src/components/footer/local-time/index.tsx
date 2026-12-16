'use client';
import { useEffect, useState } from 'react';

const format = () =>
  new Date().toLocaleString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  });

/**
 * Live Bangalore time. Rendered on the client only: the page is prerendered
 * at build time, so a server value would be frozen at the build's clock.
 */
export default function LocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    setTime(format());
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);

  return <span suppressHydrationWarning>{time}</span>;
}
