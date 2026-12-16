import { ImageResponse } from 'next/og';
import { posts } from '.velite';
import { formatDate, getReadTime } from '../utils';
import { loadOgFonts, OgFrame, OgTitle, OG_SIZE } from '@/utils/og';

export const alt = 'Engineering log by Abinash Shasini';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

/** Title size steps down as titles get longer, so every title fits in three lines */
const titleSize = (title: string) =>
  title.length <= 32 ? 132 : title.length <= 56 ? 116 : title.length <= 80 ? 100 : 84;

/** Link preview for one post: date, title, read time */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  const title = post?.title ?? 'Engineering Logs';

  return new ImageResponse(
    (
      <OgFrame
        eyebrow={`( engineering log${post ? ` · ${formatDate(post.date).toLowerCase()}` : ''} )`}
        footer={post ? getReadTime(post.content) : 'engineering logs'}
      >
        <OgTitle lines={[title]} size={titleSize(title)} />
      </OgFrame>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
