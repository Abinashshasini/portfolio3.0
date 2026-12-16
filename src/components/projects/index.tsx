import type { CSSProperties } from 'react';
import Image from 'next/image';
import Magnetic from '@/commons/magnetic';
import Reveal from '@/components/motion/reveal';
import { productsData } from '@/utils';
import { TProduct, TProductStatus } from '@/types';
import { handleSplitPhrase } from '@/utils/split';
import AutoplayVideo from './autoplay-video';
import StackMotion from './stack-motion';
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

/** One stacked card: details on the left, the demo video on the right */
const ProjectCard = ({ product, index }: { product: TProduct; index: number }) => (
  <article
    className={classes.card}
    style={{ '--i': index } as CSSProperties}
    aria-labelledby={`work_${product.id}`}
    data-stack-card
  >
    <div className={classes.cardInner} data-stack-inner>
      <div className={classes.cardInfo}>
        <div className={classes.cardTop}>
          <span className={`mono ${classes.index}`}>
            {pad(index + 1)} / {pad(productsData.length)}
            {product.client && ' · client work'}
          </span>
          <Status product={product} />
        </div>

        <h3 id={`work_${product.id}`}>{product.name}</h3>
        <p className={classes.tagline}>{product.tagline}</p>

        {product.highlights && (
          <ul className={classes.highlights}>
            {product.highlights.slice(0, 3).map((line) => (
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

      <div className={classes.cardMedia}>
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
                sizes="(min-width: 1024px) 55vw, 92vw"
                placeholder="blur"
              />
            </div>
          )
        )}
      </div>

      <span className={classes.shade} data-stack-shade aria-hidden="true" />
    </div>
  </article>
);

/**
 * Selected work: one card per project, in data order. On large screens the
 * cards pin and stack over each other (CSS sticky + <StackMotion/>), so only
 * the card on top is in focus and only its video plays.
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

      <div className={classes.stack}>
        {productsData.map((product, index) => (
          <ProjectCard key={product.id} product={product} index={index} />
        ))}
      </div>

      <Reveal target="#project_heading-title" preset="letters" />
      <Reveal target="[data-stack-card]" preset="fadeUp" each />
      <StackMotion />
    </section>
  );
};

export default Projects;
