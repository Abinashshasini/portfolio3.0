'use client';
import { Dispatch, SetStateAction } from 'react';
import { AnimatePresence } from 'framer-motion';
import SideMenu from '.';

/**
 * Side menu with its enter/exit animation. Loaded lazily by the header, so
 * framer-motion stays out of the page's initial JavaScript.
 */
export default function SideMenuPresence({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <AnimatePresence>
      {open && <SideMenu hideSideMenu={setOpen} />}
    </AnimatePresence>
  );
}
