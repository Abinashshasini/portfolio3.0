import Image from 'next/image';
import HeroMotion from './hero-motion';
import { ArrowIcon, HeroSVG } from '@/utils';
import Magnetic from '@/commons/magnetic';
import { handleSplitPhrase } from '@/utils/split';
import classes from './style.module.scss';

/** Server-rendered hero; <HeroMotion/> animates it once the intro lifts */
const HeroSection = () => {
  return (
    <section className={classes.heroContainer}>
      <div className={classes.container}>
        <section className={classes.warrper} id="hero_text_cnt">
          <div className={classes.textWrp}>
            <h2 className="league-gothic">
              {handleSplitPhrase("HI! I'M ABINASH", 'hero_heading-text')}
            </h2>
            <p id="hero_description-text">
              I have been working in the industry since 2021, creating digital
              products that are both functional and enjoyable for end users.
            </p>
          </div>
          <div className={classes.textWrp}>
            <h2 className="league-gothic">
              {handleSplitPhrase('CS ENGINEER', 'hero_heading-text')}
            </h2>
            <p id="hero_description-text">
              I’m currently working as a Frontend Developer, sculpting immersive
              digital experiences that seamlessly blend functionality and user
              appeal.
            </p>
          </div>
          <div className={classes.arrowIconSection} id="hero_arrow_icn">
            <Magnetic>
              <div className={classes.arrowIconContainer}>
                <Image
                  src={ArrowIcon}
                  alt="Arrow icon"
                  width={80}
                  height={20}
                  id="hero_arrow_img"
                />
              </div>
            </Magnetic>
            <p>Scroll Down</p>
          </div>
        </section>
      </div>
      <div className={classes.heroCircleImage}>
        <Image src={HeroSVG} alt="Hero circle image" width={100} height={100} />
      </div>
      <div style={{ height: '100svh' }}></div>
      <HeroMotion />
    </section>
  );
};

export default HeroSection;
