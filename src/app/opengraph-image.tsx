import { ImageResponse } from 'next/og';
import { loadOgFonts, OgFrame, OgTitle, OG_SIZE } from '@/utils/og';

export const alt = 'Abinash Shasini, frontend engineer: I build products people use.';
export const size = OG_SIZE;
export const contentType = 'image/png';

/** Link preview for the home page: the hero line */
export default async function Image() {
  return new ImageResponse(
    (
      <OgFrame
        eyebrow="( frontend engineer · product builder )"
        footer="frontend @ justdial · bangalore"
      >
        <OgTitle lines={['I build products', 'people use.']} size={176} />
      </OgFrame>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
