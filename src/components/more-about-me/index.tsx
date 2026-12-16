import Image from 'next/image';
import Reveal from '@/components/motion/reveal';
import { AbinashImage, ArrowDownIcon } from '@/utils';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import classes from './style.module.scss';

const MoreAboutMe = () => {
  return (
    <section className={`section-padding ${classes.container}`}>
      <div className={classes.headingCnt}>
        <Image src={ArrowDownIcon} alt="" width={50} height={50} />
        <h2 id="moreaboutme_heading-title" aria-hidden="true">
          {handleSplitPhrase(
            'Alittle bit about me /',
            'moreaboutme_heading-title'
          )}
        </h2>
      </div>

      <div className={classes.detailsWrp}>
        <div className={classes.imgCnt}>
          <Image
            src={AbinashImage}
            alt="Abinash Shasini"
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            placeholder="blur"
          />
        </div>

        <div className={classes.textCnt}>
          <h3 className={classes.desOne}>
            {handleSplitWords(
              'As a dedicated developer with a passion for design and development, I take projects from ideation to launch within our company, ensuring a seamless process that enhances our digital landscape and drives business success.',
              'moreaboutme_description--one'
            )}
          </h3>

          <div className={classes.desTwo} id="moreaboutme_description--two">
            <h4>(&nbsp;&nbsp;ABOUT ME&nbsp;&nbsp;)</h4>
            <p>
              Your friendly neighborhood frontend developer, and JavaScript
              engineer. I spend my days (and often nights) painting the Internet
              canvas with <b>PROJECTS</b> and lines of code, turning zeroes and
              ones into immersive, interactive experiences.
              <br /> <br /> When I&apos;m not crafting beautiful web
              experiences, you can find me lifting weights or Getting lost in
              the rhythm of a badminton match, fully immersed in the fast-paced
              rallies and strategic plays. anyways you can always{' '}
              <b>CONTACT ME</b>
            </p>
          </div>
        </div>
      </div>
      <Reveal target="#moreaboutme_heading-title" preset="letters" />
      <Reveal target="#moreaboutme_description--one" preset="words" />
      <Reveal target="#moreaboutme_description--two" preset="fadeUp" />
    </section>
  );
};

export default MoreAboutMe;
