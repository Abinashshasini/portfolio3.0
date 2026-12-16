import Link from 'next/link';
import Reveal from '@/components/motion/reveal';
import { experienceData, productsData } from '@/utils';
import { handleSplitPhrase } from '@/utils/split';
import classes from './style.module.scss';

/** First full-time role; drives the "years shipping" stat */
const CAREER_START = 2021;

const yearsShipping = new Date().getFullYear() - CAREER_START;
const liveProducts = productsData.filter((p) => p.status === 'live' && !p.client).length;

const STATS = [
  { value: `${yearsShipping}+`, label: 'years shipping to production' },
  { value: '30%', label: 'faster app from web-vitals work at Justdial' },
  { value: String(liveProducts).padStart(2, '0'), label: 'own products live' },
];

/**
 * "Don't take my word for it": an experience timeline (live dot on the current
 * role, mono date pills, impact bullets) beside a dark at-a-glance card with
 * the headline numbers. Curtain reveal: the wrapper starts 100svh early, so the
 * panel pins at the top of the viewport underneath "About me" (z-index 2) and
 * is uncovered as that section scrolls away. The trailing spacer is the length
 * of the pin; it works whatever the panel's height.
 */
const Experience = () => {
  return (
    <div className={classes.mtNegative}>
      <section
        className={`section-padding ${classes.container}`}
        id="experience"
      >
        <div className={classes.heading}>
          <p className={`mono ${classes.eyebrow}`}>( experience )</p>
          <h2 id="experience_heading-title">
            {handleSplitPhrase(
              "Don't take my word for it /",
              'experience_heading-title'
            )}
          </h2>
        </div>

        <div className={classes.layout}>
          <ol className={classes.timeline}>
            {experienceData.map((job) => (
              <li
                key={job.id}
                className={classes.entry}
                data-experience-entry
                data-current={job.current ? '' : undefined}
              >
                <span className={classes.node} aria-hidden="true">
                  {job.current && <span className="live-dot" />}
                </span>

                <div className={classes.entryTop}>
                  {job.period && (
                    <span className={`mono ${classes.pill}`}>{job.period}</span>
                  )}
                  <span className={`mono ${classes.where}`}>
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noreferrer">
                        {job.company} ↗
                      </a>
                    ) : (
                      job.company
                    )}
                    {job.location && <span> · {job.location}</span>}
                  </span>
                </div>

                <h3>{job.position}</h3>
                <p>{job.description}</p>

                {job.highlights && (
                  <ul className={classes.highlights}>
                    {job.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}

                <ul className={`mono ${classes.stack}`} aria-label="Stack">
                  {job.stack.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <aside className={classes.glance} id="experience_glance">
            <p className={`mono ${classes.glanceEyebrow}`}>( at a glance )</p>
            <dl className={classes.stats}>
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="mono">{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
            <p className={classes.now}>
              <span className="live-dot" aria-hidden="true" />
              {experienceData[0].position} at Justdial, Bangalore
            </p>
            <div className={classes.links}>
              <Link href="/blogs">Read the engineering logs →</Link>
              <a href="#reviews">What peers say ↓</a>
            </div>
          </aside>
        </div>
      </section>
      <div aria-hidden="true" className={classes.mtPositive} />

      <Reveal target="#experience_heading-title" preset="letters" />
      <Reveal target="[data-experience-entry]" preset="fadeUp" each />
      <Reveal target="#experience_glance" preset="fadeUp" />
    </div>
  );
};

export default Experience;
