import { BiSolidMobileVibration } from 'react-icons/bi';
import { IoNewspaper } from 'react-icons/io5';
import Link from 'next/link';
import Magnetic from '@/commons/magnetic';
import Reveal from '@/components/motion/reveal';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import ContactCard from './contact-card';
import LocalTime from './local-time';
import classes from './style.module.scss';

const FooterSection = () => {
  return (
    <footer className={`section-padding ${classes.container}`} id="contact">
      <div className={classes.headingCnt}>
        <h2 aria-hidden="true">
          {handleSplitPhrase(
            'Have Something In Mind /',
            'footer_heading-title'
          )}
        </h2>
      </div>
      <div className={classes.footerHeading}>
        <p>(Contact ME)</p>
        <p>
          {handleSplitWords(
            "Drop me a line anytime for job updates or just to connect. I'm here to help!",
            'footer--description'
          )}
        </p>
      </div>
      <div className={classes.infoContainer}>
        <Magnetic>
          <a
            href="assets/images/abinash-shasini-resume.pdf"
            download="abinsh-shasini-resume.pdf"
          >
            <div className={classes.infosWrp}>
              <IoNewspaper /> <span>Resume</span>
            </div>
          </a>
        </Magnetic>

        <Magnetic>
          <a href="tel:7749012570">
            <div className={classes.infosWrp}>
              <BiSolidMobileVibration /> <span>Phone</span>
            </div>
          </a>
        </Magnetic>
      </div>

      {/* Contact card for email recive */}
      <ContactCard />

      <div className={classes.copyrightinfo}>
        <h3>
          ©{new Date().getFullYear()}
          <br />
          Abinash Shasini
        </h3>

        <div className={classes.timeCnt}>
          <h4>Local Time</h4>
          <p>
            <LocalTime /> Bangalore, INDIA
          </p>
        </div>
      </div>

      <div className={classes.socialCnt}>
        <h2>Socials</h2>
        <div className={classes.socialWrp}>
          <Magnetic>
            <Link href="https://www.linkedin.com/in/abinash-shasini/">
              LinkedIn
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="https://github.com/Abinashshasini">Github</Link>
          </Magnetic>
          <Magnetic>
            <Link href={`https://twitter.com/ShasiniAbinash`}>Twitter</Link>
          </Magnetic>
          <Magnetic>
            <Link href="https://www.facebook.com/abinash.shasini/">
              Facebook
            </Link>
          </Magnetic>
        </div>
      </div>
      <Reveal target="#footer_heading-title" preset="letters" />
      <Reveal target="#footer--description" preset="words" />
    </footer>
  );
};

export default FooterSection;
