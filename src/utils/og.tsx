import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ReactNode } from 'react';
import { SITE_HOST } from './site';

/**
 * Shared frame for the generated link-preview images (opengraph-image.tsx).
 * Satori can't read woff2, so the display and mono faces ship as TTF in
 * src/assets/og-fonts (both SIL Open Font License).
 */
export const OG_SIZE = { width: 1200, height: 630 };

export const OG = {
  bg: '#131311',
  text: '#d1d1c7',
  muted: '#a29e9a',
  line: 'rgba(209, 209, 199, 0.16)',
  signal: '#ff4f00',
};

export async function loadOgFonts() {
  const dir = join(process.cwd(), 'src/assets/og-fonts');
  const [gothic, mono, monoMedium] = await Promise.all([
    readFile(join(dir, 'LeagueGothic-Regular.ttf')),
    readFile(join(dir, 'GeistMono-Regular.ttf')),
    readFile(join(dir, 'GeistMono-Medium.ttf')),
  ]);
  return [
    { name: 'League Gothic', data: gothic, weight: 400 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: mono, weight: 400 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: monoMedium, weight: 500 as const, style: 'normal' as const },
  ];
}

/** Mono eyebrow + host on top, the content, then a signal dot + name bar */
export function OgFrame({
  eyebrow,
  footer,
  children,
}: {
  eyebrow: string;
  footer: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '60px 72px 56px',
        background: OG.bg,
        backgroundImage:
          'radial-gradient(circle at 92% 110%, rgba(255, 79, 0, 0.16), rgba(255, 79, 0, 0) 45%)',
        color: OG.text,
        fontFamily: 'Geist Mono',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 24,
          color: OG.muted,
        }}
      >
        <span>{eyebrow}</span>
        <span>{SITE_HOST}</span>
      </div>

      {children}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 28,
          borderTop: `1px solid ${OG.line}`,
          fontSize: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: OG.signal,
            }}
          />
          <span style={{ fontWeight: 500 }}>abinash shasini</span>
        </div>
        <span style={{ color: OG.muted }}>{footer}</span>
      </div>
    </div>
  );
}

/** League Gothic display line(s), uppercased in JS so Satori needn't transform */
export function OgTitle({
  lines,
  size,
}: {
  lines: string[];
  size: number;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'League Gothic',
        fontSize: size,
        lineHeight: 0.92,
        color: OG.text,
      }}
    >
      {lines.map((line) => (
        <span key={line}>{line.toUpperCase()}</span>
      ))}
    </div>
  );
}
