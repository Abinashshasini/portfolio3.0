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

  // Children passed from a server component can arrive as a lazy reference
  // rather than a plain element (React dev mode does this when it chunks the
  // RSC payload). Cloning a lazy node yields an element with an undefined
  // type, so unwrap it first: Children.toArray resolves lazy children.
  const [child] = React.Children.toArray(children);
  if (!React.isValidElement(child)) return children;

  // Hands the ref object to the child; .current is only read in the effect.
  // eslint-disable-next-line react-hooks/refs
  return React.cloneElement(child, { ref: magnetic });
};

export default Magnetic;
