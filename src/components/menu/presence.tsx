'use client';
import { Dispatch, SetStateAction } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import SideMenu from '.';

/**
 * Side menu with its enter/exit animation. Loaded lazily by the header, so
 * framer-motion stays out of the page's initial JavaScript. With reduced
 * motion on, MotionConfig drops the slides and keeps only the fades.
 */
export default function SideMenuPresence({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && <SideMenu hideSideMenu={setOpen} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
