import { ImageResponse } from 'next/og';
import { posts } from '.velite';
import { loadOgFonts, OgFrame, OgTitle, OG_SIZE } from '@/utils/og';

export const alt = 'Engineering Logs by Abinash Shasini';
export const size = OG_SIZE;
export const contentType = 'image/png';

/** Link preview for the blog index */
export default async function Image() {
  const count = String(posts.length).padStart(2, '0');
  return new ImageResponse(
    (
      <OgFrame eyebrow="( engineering logs )" footer={`${count} logs · notes from building for the web`}>
        <OgTitle lines={['Engineering', 'logs /']} size={176} />
      </OgFrame>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
