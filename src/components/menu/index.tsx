import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { fade, menuSlide } from './animation';
import Link from './link';
import LocalTime from '@/components/footer/local-time';
import { contactEmail, navItems, socialLinks } from '@/utils';
import { TNavData } from '@/types';
import classes from './style.module.scss';

/**
 * Side menu: a dark panel that slides in from the left over a dimmed page.
 * Numbered links with a signal dot, then email, local time and socials.
 * Escape or a click on the dimmed page closes it.
 */
const SideMenu = ({
  hideSideMenu,
}: {
  hideSideMenu: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const pathname = usePathname();
  const [selectedIndicator, setSelectedIndicator] = useState(pathname);
  const panelRef = useRef<HTMLElement>(null);

  /** Escape closes; focus moves to the panel so Tab starts at the first link */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') hideSideMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    panelRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hideSideMenu]);

  return (
    <>
      <motion.div
        className={classes.overlay}
        variants={fade}
        initial="initial"
        animate="enter"
        exit="exit"
        onClick={() => hideSideMenu(false)}
        aria-hidden="true"
      />
      <motion.nav
        id="menu"
        ref={panelRef}
        tabIndex={-1}
        aria-label="Site menu"
        variants={menuSlide}
        initial="initial"
        animate="enter"
        exit="exit"
        className={classes.panel}
      >
        <div>
          <p className={`mono ${classes.label}`}>( navigation )</p>
          <ol
            className={classes.navItems}
            onMouseLeave={() => setSelectedIndicator(pathname)}
          >
            {navItems.map((data: TNavData, index) => (
              <Link
                key={data.id}
                data={{ ...data, index }}
                isActive={selectedIndicator === data.href}
                setSelectedIndicator={setSelectedIndicator}
                hideSideMenu={hideSideMenu}
              />
            ))}
          </ol>
        </div>

        <div className={classes.footer}>
          <div>
            <p className={`mono ${classes.label}`}>( get in touch )</p>
            <a href={`mailto:${contactEmail}`} className={classes.email}>
              {contactEmail}
            </a>
            <p className={`mono ${classes.time}`}>
              <LocalTime /> · Bangalore, IN
            </p>
          </div>
          <ul className={classes.socials}>
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.nav>
    </>
  );
};

export default SideMenu;
