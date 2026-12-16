import Magnetic from '@/commons/magnetic';
import Reveal from '@/components/motion/reveal';
import { handleSplitPhrase, handleSplitWords } from '@/utils/split';
import ContactCard from './contact-card';
import CopyEmail from './copy-email';
import LocalTime from './local-time';
import classes from './style.module.scss';

const EMAIL = 'abinashshaini125@gmail.com';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abinash-shasini/' },
  { label: 'GitHub', href: 'https://github.com/Abinashshasini' },
  { label: 'Twitter', href: 'https://twitter.com/ShasiniAbinash' },
  { label: 'Facebook', href: 'https://www.facebook.com/abinash.shasini/' },
];

/**
 * Contact: heading, then direct channels beside a dark message card
 * (<ContactCard/>, the only client part besides copy + clock), then a
 * bottom bar with socials.
 */
const FooterSection = () => {
  return (
    <footer className={`section-padding ${classes.container}`} id="contact">
      <div className={classes.heading}>
        <p className={`mono ${classes.eyebrow}`}>( contact )</p>
        <h2 id="footer_heading-title">
          {handleSplitPhrase('Have something in mind /', 'footer_heading-title')}
        </h2>
      </div>

      <div className={classes.layout}>
        <div className={classes.side}>
          <p className={classes.lede}>
            {handleSplitWords(
              'Drop me a line about a role, a product idea, or just to talk shop. Every message comes straight to my inbox.',
              'footer--description'
            )}
          </p>

          <dl className={classes.channels} id="footer_channels">
            <div>
              <dt className="mono">email</dt>
              <dd>
                <CopyEmail email={EMAIL} />
              </dd>
            </div>
            <div>
              <dt className="mono">phone</dt>
              <dd>
                <a href="tel:7749012570">Tap to call ↗</a>
              </dd>
            </div>
            <div>
              <dt className="mono">resume</dt>
              <dd>
                <a
                  href="/assets/images/abinash-shasini-resume.pdf"
                  download="abinash-shasini-resume.pdf"
                >
                  Download PDF ↓
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono">local time</dt>
              <dd>
                <LocalTime /> · Bangalore, IN
              </dd>
            </div>
          </dl>
        </div>

        <ContactCard />
      </div>

      <div className={classes.bottom}>
        <p className="mono">© {new Date().getFullYear()} abinash shasini</p>
        <ul className={classes.socials}>
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <Magnetic>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label} <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>
      </div>

      <Reveal target="#footer_heading-title" preset="letters" />
      <Reveal target="#footer--description" preset="words" />
      <Reveal target="#footer_channels" preset="fadeUp" />
      <Reveal target="#contact_card" preset="fadeUp" />
    </footer>
  );
};

export default FooterSection;
