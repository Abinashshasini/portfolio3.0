import SkillCard from './skills-card';
import Reveal from '@/components/motion/reveal';
import { skillsData } from '@/utils';
import { TAboutData } from '@/types';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import classes from './style.module.scss';

const AboutSection = () => {
  return (
    <section className={`section-padding ${classes.container}`} id="skills">
      <div className={classes.heading}>
        <h2 id="about_heading-title">
          {handleSplitPhrase('What i do /', 'about_heading-title')}
        </h2>
        <div className={classes.description}>
          <h4>(&nbsp;&nbsp;SERVICES&nbsp;&nbsp;)</h4>
          <h3>
            {handleSplitWords(
              'Results-driven software engineer with a proven track record of crafting complex, high-quality solutions for web and mobile apps. I excel at solving intricate coding challenges and driving innovation to boost project success and business growth.',
              'about_heading-description'
            )}
          </h3>
        </div>
      </div>
      <div className={classes.skillsWrp}>
        {skillsData.map((element: TAboutData, index: number) => (
          <SkillCard index={index} data={element} key={element.id} />
        ))}
      </div>
      <Reveal target="#about_heading-title" preset="letters" />
      <Reveal target="#about_heading-description" preset="words" />
    </section>
  );
};

export default AboutSection;
