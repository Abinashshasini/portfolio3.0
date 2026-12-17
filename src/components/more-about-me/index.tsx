import Image from 'next/image';
import Reveal from '@/components/motion/reveal';
import { AbinashImage } from '@/utils';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import classes from './style.module.scss';

const PRINCIPLES = [
  {
    title: 'Fast is a feature',
    text: 'I measure before I optimise: Core Web Vitals and real-user data first, then the fix. A page that feels instant is design work too.',
  },
  {
    title: 'Motion with a purpose',
    text: 'Animation should show what changed, never make you wait for it. And it steps aside when you ask for reduced motion.',
  },
  {
    title: 'Ship small, then polish',
    text: 'A small tool in people’s hands teaches more than a big one sitting in a branch. Real use tells me what to build next.',
  },
];

const START_YEAR = 2021;

/**
 * "A little bit about me": the dark tail of the projects panel. Portrait on
 * the left (sticky on desktop, colour on hover), a short intro, how I work,
 * and a few quick facts. Keeps z-index 2 and the rounded bottom so the
 * experience curtain slides out from under it.
 */
const MoreAboutMe = () => {
  return (
    <section className={`section-padding ${classes.container}`} id="about">
      <div className={classes.heading}>
        <p className={`mono ${classes.eyebrow}`}>( about )</p>
        <h2 id="moreaboutme_heading-title" aria-label="A little bit about me">
          {handleSplitPhrase(
            'A little bit about me /',
            'moreaboutme_heading-title'
          )}
        </h2>
      </div>

      <div className={classes.layout}>
        <figure className={classes.portrait}>
          <div className={classes.photo} id="moreaboutme_photo">
            <Image
              src={AbinashImage}
              alt="Portrait of Abinash Shasini"
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              placeholder="blur"
            />
          </div>
          <figcaption className="mono">
            <span>abinash shasini</span>
            <span>bangalore · in</span>
          </figcaption>
        </figure>

        <div className={classes.body}>
          <p className={classes.lead}>
            {handleSplitWords(
              'I’m Abinash, a frontend engineer in Bangalore. By day I build for Justdial; after hours I make small products of my own and write about how the web really works.',
              'moreaboutme_lead'
            )}
          </p>

          <div className={classes.story} id="moreaboutme_story">
            <p className={`mono ${classes.label}`}>( about me )</p>
            <p>
              Your friendly neighbourhood frontend developer and JavaScript
              engineer. I spend my days (and often nights) painting the
              Internet canvas with <a href="#work">projects</a> and lines of
              code, turning zeroes and ones into immersive, interactive
              experiences.
            </p>
            <p>
              When I&apos;m not crafting web experiences, you can find me
              lifting weights or getting lost in the rhythm of a badminton
              match, fully immersed in the fast-paced rallies and strategic
              plays. Anyway, you can always{' '}
              <a href="#contact">contact me</a>.
            </p>
          </div>

          <div>
            <p className={`mono ${classes.label}`}>( how i work )</p>
            <ol className={classes.principles}>
              {PRINCIPLES.map((item, index) => (
                <li key={item.title} data-about-principle>
                  <span className={`mono ${classes.index}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <dl className={classes.facts} id="moreaboutme_facts">
            <div>
              <dt className="mono">based in</dt>
              <dd>Bangalore, India</dd>
            </div>
            <div>
              <dt className="mono">shipping since</dt>
              <dd>{START_YEAR}</dd>
            </div>
            <div>
              <dt className="mono">off the clock</dt>
              <dd>Lifting weights, badminton</dd>
            </div>
            <div>
              <dt className="mono">say hi</dt>
              <dd>
                <a href="#contact" className={classes.contactLink}>
                  Get in touch ↓
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <Reveal target="#moreaboutme_heading-title" preset="letters" />
      <Reveal target="#moreaboutme_photo" preset="mediaExpand" />
      <Reveal target="#moreaboutme_lead" preset="words" />
      <Reveal target="#moreaboutme_story" preset="fadeUp" />
      <Reveal target="[data-about-principle]" preset="fadeUp" each />
      <Reveal target="#moreaboutme_facts" preset="fadeUp" />
    </section>
  );
};

export default MoreAboutMe;
