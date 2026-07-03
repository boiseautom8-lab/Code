"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Transition de page (App Router) : fondu + léger déplacement, < 400 ms.
 * `template.tsx` est remonté à chaque navigation, ce qui rejoue l'animation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
