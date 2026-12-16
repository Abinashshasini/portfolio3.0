'use client';
import React, { FC } from 'react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { opacity, slideUp, easing } from './animation';
import styles from './style.module.scss';

const words = [
  'Hello',
  'नमस्ते',
  'ನಮಸ್ಕಾರ',
  'హలో',
  'வணக்கம்',
  'Bonjour',
  'Ciao',
  'Olà',
  'やあ',
  'Hallå',
  'ନମସ୍କାର',
];

/** Timing of the greeting cycle. The page lifts the preloader after PRELOADER_MS. */
const FIRST_WORD_MS = 600;
const WORD_MS = 90;
export const PRELOADER_MS = FIRST_WORD_MS + WORD_MS * (words.length - 1) + 200;
/** sessionStorage key: the preloader is shown once per browser session */
export const PRELOADER_SEEN_KEY = 'preloader-seen';

const Preloader: FC = () => {
  /** Required states for preloader component */
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height + 300} 0 ${
    dimension.height
  }  L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height}  L0 0`;

  /** Animation for curves */
  const curve = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: easing },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: easing, delay: 0.3 },
    },
  };

  /** Effect to set the width and height as per the device on mount */
  useEffect(() => {
    setDimension({
      width: document.documentElement?.clientWidth,
      height: document.documentElement?.clientHeight,
    });
  }, []);

  /** Effect to cycle through the greetings */
  useEffect(() => {
    if (index == words.length - 1) return;
    const id = setTimeout(
      () => setIndex(index + 1),
      index == 0 ? FIRST_WORD_MS : WORD_MS
    );
    return () => clearTimeout(id);
  }, [index]);

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className={styles.container}
    >
      {dimension.width > 0 && (
        <>
          <motion.p variants={opacity} initial="initial" animate="enter">
            <span></span>
            {words[index]}
          </motion.p>
          <svg>
            <motion.path
              variants={curve}
              initial="initial"
              exit="exit"
            ></motion.path>
          </svg>
        </>
      )}
    </motion.div>
  );
};

export default Preloader;
