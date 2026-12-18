'use client';
import { FC, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useLenis } from 'lenis/react';
import { navItems } from '@/utils';
import { RESUME_PATH } from '@/utils/site';
import { useIntro } from '@/components/intro';
import Magnetic from '@/commons/magnetic';
import classes from './style.module.scss';
import { TNavData } from '@/types';

/** Menu + framer-motion load after hydration, off the critical path */
const SideMenuPresence = dynamic(() => import('../menu/presence'), {
  ssr: false,
});

const Header: FC = () => {
  const { isLoading } = useIntro();
  const lenis = useLenis();
  /** Required states and refs */
  const [showMenuButton, setShowMenuButton] = useState<boolean>(false);
  const [showSideMenu, setShowSideMenu] = useState<boolean>(false);

  /** Animate the nav items in once the preloader has lifted */
  useGSAP(() => {
    if (isLoading) return;
    gsap.fromTo(
      '#hero_list-item',
      { y: 20 },
      { y: 0, delay: 0.6, stagger: 0.1, duration: 0.5 }
    );
  }, [isLoading]);

  /** Function to keep track of page scroll to show the hamburger menu */
  const handleScroll = () => {
    if (window && window.scrollY > 200) {
      setShowMenuButton(true);
    } else {
      setShowMenuButton(false);
    }
  };
  /** Pause smooth scrolling while the side menu is open */
  useEffect(() => {
    if (!lenis) return;
    if (showSideMenu) lenis.stop();
    else lenis.start();
  }, [showSideMenu, lenis]);

  /** Effect to add scroll event listener */
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={classes.container}>
      {!showMenuButton && (
        <>
          <Magnetic>
            <Link href="/" className={classes.wordmark} aria-label="Abinash Shasini, home">
              <span className={classes.copy}>©</span>
              <span className={classes.name}>
                <span>Abinash</span>
                <span>Shasini</span>
              </span>
            </Link>
          </Magnetic>
          <nav aria-label="Primary">
            <ul className={classes.menuContainer}>
              {navItems.map((element: TNavData) => (
                <li key={element.id} id="hero_list-item">
                  <Magnetic>
                    <a href={element.href}>{element.title}</a>
                  </Magnetic>
                </li>
              ))}
              <li id="hero_list-item">
                <Magnetic>
                  <a href={RESUME_PATH} target="_blank" rel="noreferrer">
                    Resume ↗
                  </a>
                </Magnetic>
              </li>
            </ul>
          </nav>
        </>
      )}

      <button
        aria-label="Hamburger Menu button"
        aria-expanded={showSideMenu}
        aria-controls="menu"
        data-visible={showMenuButton}
        className={classes.hamBurgerMenu}
        onClick={() => setShowSideMenu(!showSideMenu)}
      >
        <span data-open={showSideMenu}></span>
        <span data-open={showSideMenu}></span>
      </button>

      <SideMenuPresence open={showSideMenu} setOpen={setShowSideMenu} />
    </header>
  );
};

export default Header;
