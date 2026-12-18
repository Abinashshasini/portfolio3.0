import type { IconType } from 'react-icons';
import {
  LuAppWindow,
  LuGauge,
  LuLayoutTemplate,
  LuMousePointerClick,
  LuServer,
  LuSparkles,
} from 'react-icons/lu';
import Reveal from '@/components/motion/reveal';
import { capabilitiesData } from '@/utils';
import { TCapabilityIcon } from '@/types';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import classes from './style.module.scss';

const ICONS: Record<TCapabilityIcon, IconType> = {
  interface: LuLayoutTemplate,
  speed: LuGauge,
  motion: LuMousePointerClick,
  apps: LuAppWindow,
  backend: LuServer,
  ai: LuSparkles,
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * "What I do": a grid of capability cards on the dark panel. Each card has a
 * mono index, an icon tile, a one-line claim and its stack; the `highlight`
 * card carries the signal accent for what I'm pushing into right now.
 */
const AboutSection = () => {
  return (
    <section className={`section-padding ${classes.container}`} id="skills">
      <div className={classes.heading}>
        <div>
          <p className={`mono ${classes.eyebrow}`}>( what i do )</p>
          <h2 id="about_heading-title">
            {handleSplitPhrase('What i do /', 'about_heading-title')}
            <sup className="mono">{pad(capabilitiesData.length)}</sup>
          </h2>
        </div>
        <p className={classes.intro}>
          {handleSplitWords(
            'I build with the product in mind, not just the ticket. I care about what ships: interfaces people enjoy, pages that load before you notice, and lately, AI features that earn their place.',
            'about_heading-description'
          )}
        </p>
      </div>

      <ul className={classes.grid}>
        {capabilitiesData.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li
              key={item.id}
              className={classes.card}
              data-capability-card
              data-highlight={item.highlight ? '' : undefined}
            >
              <div className={classes.cardTop}>
                <span className={classes.iconTile} aria-hidden="true">
                  <Icon />
                </span>
                {item.highlight ? (
                  <span className={`mono ${classes.badge}`}>
                    <span className="live-dot" aria-hidden="true" />
                    {item.highlight}
                  </span>
                ) : (
                  <span className={`mono ${classes.index}`}>{item.id}</span>
                )}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className={`mono ${classes.tags}`} aria-label="Tools">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <Reveal target="#about_heading-title" preset="letters" />
      <Reveal target="#about_heading-description" preset="words" />
      <Reveal target="[data-capability-card]" preset="fadeUp" each />
    </section>
  );
};

export default AboutSection;
