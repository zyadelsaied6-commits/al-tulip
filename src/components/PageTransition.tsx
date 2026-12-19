import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.36, ease: LUXURY_EASE }}
      className="min-h-[calc(100svh-72px)]"
    >
      {children}
    </motion.div>
  );
}
