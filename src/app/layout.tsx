import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Geist_Mono, League_Gothic } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import SmoothScroll from '@/components/smooth-scroll';
import './globals.css';

const roboto = localFont({
  src: [
    {
      path: '../../public/assets/fonts/OverusedGrotesk-Light.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/OverusedGrotesk-Book.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/OverusedGrotesk-Medium.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/assets/fonts/OverusedGrotesk-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
});

/** Display font, self-hosted by next/font (replaces the render-blocking CSS @import) */
const leagueGothic = League_Gothic({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-league-gothic',
});

/** Data face: dates, stacks, versions, status labels */
const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Abinash Shasini Software Developer',
  description: "Abinash shasini's personal portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} ${leagueGothic.variable} ${geistMono.variable}`}>
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
