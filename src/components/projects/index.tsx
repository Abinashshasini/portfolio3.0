import Image from 'next/image';
import Magnetic from '@/commons/magnetic';
import Reveal from '@/components/motion/reveal';
import { productsData } from '@/utils';
import { TProduct, TProductStatus } from '@/types';
import { handleSplitPhrase } from '@/utils/split';
import AutoplayVideo from './autoplay-video';
import classes from './style.module.scss';

const STATUS_LABEL: Record<TProductStatus, string> = {
  live: 'live',
  building: 'building',
  lab: 'in the lab',
};

const pad = (n: number) => String(n).padStart(2, '0');

/** "● live · v1.0.5" style status chip */
const Status = ({ product }: { product: TProduct }) => (
  <span className={`mono ${classes.status}`} data-status={product.status}>
    <span className={classes.statusDot} aria-hidden="true" />
    {STATUS_LABEL[product.status]}
    {product.version && ` · ${product.version}`}
  </span>
);

/** One project: video (or poster) that opens up on scroll, then the story */
const Showcase = ({ product, index }: { product: TProduct; index: number }) => (
  <article className={classes.featured} aria-labelledby={`work_${product.id}`}>
    <div className={classes.featuredMedia} data-work-media>
      {product.video && product.poster ? (
        <AutoplayVideo
          src={product.video}
          poster={product.poster.src}
          label={`${product.name} demo`}
        />
      ) : (
        product.poster && (
          <div className={classes.videoFrame}>
            <Image
              src={product.poster}
              alt={`${product.name} screenshot`}
              fill
              sizes="(min-width: 1440px) 1320px, 92vw"
              placeholder="blur"
            />
          </div>
        )
      )}
    </div>

    <div className={classes.featuredBody}>
      <div className={classes.featuredTitle}>
        <span className={`mono ${classes.index}`}>
          {pad(index + 1)} / {pad(productsData.length)}
          {product.client && ' · client work'}
        </span>
        <h3 id={`work_${product.id}`}>{product.name}</h3>
        <Status product={product} />
      </div>
      <div className={classes.featuredCopy}>
        <p className={classes.tagline}>{product.tagline}</p>
        {product.description && <p>{product.description}</p>}
        {product.highlights && (
          <ul className={classes.highlights}>
            {product.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
        <dl className={`mono ${classes.meta}`}>
          <div>
            <dt>role</dt>
            <dd>{product.role}</dd>
          </div>
          <div>
            <dt>stack</dt>
            <dd>{product.stack.join(' · ')}</dd>
          </div>
          <div>
            <dt>year</dt>
            <dd>{product.year}</dd>
          </div>
          <div>
            <dt>code</dt>
            <dd>
              {product.client
                ? 'private (client)'
                : product.repo || product.href?.includes('github.com')
                  ? 'open source'
                  : '—'}
            </dd>
          </div>
        </dl>
        <div className={classes.ctaRow}>
          {product.href && (
            <Magnetic>
              <a
                href={product.href}
                className={classes.cta}
                target="_blank"
                rel="noreferrer"
              >
                {product.ctaLabel ?? 'Visit'} <span aria-hidden="true">↗</span>
              </a>
            </Magnetic>
          )}
          {product.repo && (
            <a
              href={product.repo}
              className={classes.secondaryCta}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  </article>
);

/**
 * Selected work: every project gets the full showcase, in data order.
 * Each video plays only while it is in view (see AutoplayVideo).
 */
const Projects = () => {
  return (
    <section className={`section-padding ${classes.container}`} id="work">
      <div className={classes.headingCnt}>
        <p className={`mono ${classes.eyebrow}`}>( selected work )</p>
        <h2 aria-label="Selected work" id="project_heading-title">
          {handleSplitPhrase('Selected Work', 'project_heading-title')}
          <sup className="mono">{pad(productsData.length)}</sup>
        </h2>
      </div>

      {productsData.map((product, index) => (
        <Showcase key={product.id} product={product} index={index} />
      ))}

      <Reveal target="#project_heading-title" preset="letters" />
      <Reveal target="[data-work-media]" preset="mediaExpand" each />
    </section>
  );
};

export default Projects;
