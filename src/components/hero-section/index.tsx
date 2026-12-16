import Link from 'next/link';
import { posts } from '.velite';
import HeroMotion from './hero-motion';
import LocalTime from '@/components/footer/local-time';
import { getReadTime } from '@/app/blogs/utils';
import { handleSplitPhrase } from '@/utils/split';
import classes from './style.module.scss';

/** Newest engineering log, surfaced as the hero card. Read at build time. */
const latestPost = [...posts].sort((a, b) => b.date.localeCompare(a.date))[0];
const postCount = String(posts.length).padStart(2, '0');

/** e.g. "feb 2026" */
const shortDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

/**
 * Server-rendered hero, in the same language as the sections below it:
 * mono meta, a giant Grotesk headline pinned to the bottom, a dark card with
 * the latest engineering log. The stage is sticky; the dark "What I do" panel slides over
 * it. <HeroMotion/> animates it once the intro lifts.
 */
const HeroSection = () => {
  return (
    <section className={classes.hero} id="hero">
      <div className={classes.stage} id="hero_stage">
        <div className={classes.top}>
          <div className={classes.intro} id="hero_intro">
            <p className={`mono ${classes.eyebrow}`}>
              ( frontend engineer · product builder )
            </p>
            <p className={classes.lede}>
              Frontend engineer at Justdial, shipping for the web since 2021.
              After hours I build my own products and write{' '}
              <Link href="/blogs">engineering logs</Link> on how the web
              really works.
            </p>
          </div>

          {latestPost && (
            <Link
              href={`/blogs/${latestPost.slug}`}
              className={classes.nowCard}
              id="hero_now_card"
            >
              <span className={classes.count} aria-hidden="true">
                <span>{postCount}</span>
                <span className="mono">logs</span>
              </span>
              <span className={classes.nowBody}>
                <span className={`mono ${classes.nowLabel}`}>
                  latest log · {shortDate(latestPost.date)}
                </span>
                <span className={classes.nowName}>{latestPost.title}</span>
                <span className={`mono ${classes.nowTagline}`}>
                  {getReadTime(latestPost.content)}
                </span>
              </span>
              <span className={classes.nowArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          )}
        </div>

        <h1 className={classes.headline} aria-label="I build products people use.">
          <span className={classes.line} aria-hidden="true">
            {handleSplitPhrase('I build products', 'hero_heading-text')}
            <sup className="mono">(since 2021)</sup>
          </span>
          <span className={`${classes.line} ${classes.lineTwo}`} aria-hidden="true">
            {handleSplitPhrase('people use.', 'hero_heading-text')}
          </span>
        </h1>

        <div className={`mono ${classes.meta}`} id="hero_meta">
          <span>
            bangalore, in · <LocalTime /> ist
          </span>
          <span className={classes.metaMid}>currently @ justdial</span>
          <a href="#skills">scroll ↓</a>
        </div>
      </div>
      <div className={classes.spacer} aria-hidden="true" />
      <HeroMotion />
    </section>
  );
};

export default HeroSection;
