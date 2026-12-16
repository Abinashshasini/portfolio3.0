'use client';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Magnetic = ({ children }) => {
  const magnetic = useRef(null);

  useEffect(() => {
    const el = magnetic.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', {
      duration: 1,
      ease: 'elastic.out(1, 0.3)',
    });
    const yTo = gsap.quickTo(el, 'y', {
      duration: 1,
      ease: 'elastic.out(1, 0.3)',
    });

    /** Pull the element towards the cursor */
    const handleMove = (e) => {
      const { height, width, left, top } = el.getBoundingClientRect();
      xTo((e.clientX - (left + width / 2)) * 0.35);
      yTo((e.clientY - (top + height / 2)) * 0.35);
    };
    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      gsap.killTweensOf(el);
    };
  }, []);

  return React.cloneElement(children, { ref: magnetic });
};

export default Magnetic;
