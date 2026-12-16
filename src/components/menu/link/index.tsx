import { Dispatch, FC, SetStateAction } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { slide, scale } from '../animation';
import Magnetic from '@/commons/magnetic';
import { TNavData } from '@/types';
import styles from './style.module.scss';

interface IProps {
  data: TNavData;
  isActive: boolean;
  setSelectedIndicator: Dispatch<SetStateAction<string>>;
  hideSideMenu: Dispatch<SetStateAction<boolean>>;
}

/** One menu row: signal dot, mono index and the title. Slides in on its own delay */
const LinkComponent: FC<IProps> = ({
  data,
  isActive,
  hideSideMenu,
  setSelectedIndicator,
}) => {
  const { title, href, index = 0 } = data;

  return (
    <motion.li
      className={styles.link}
      data-active={isActive || undefined}
      onMouseEnter={() => setSelectedIndicator(href)}
      custom={index}
      variants={slide}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <motion.span
        variants={scale}
        initial="closed"
        animate={isActive ? 'open' : 'closed'}
        className={styles.indicator}
        aria-hidden="true"
      />
      <Magnetic>
        <Link
          href={href}
          onClick={() => hideSideMenu(false)}
          onFocus={() => setSelectedIndicator(href)}
        >
          <span className={`mono ${styles.index}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={styles.title}>{title}</span>
        </Link>
      </Magnetic>
    </motion.li>
  );
};

export default LinkComponent;
