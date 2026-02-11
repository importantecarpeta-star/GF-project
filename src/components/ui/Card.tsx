import type { PropsWithChildren } from 'react';
import { motion } from 'framer-motion';

interface CardProps extends PropsWithChildren {
  className?: string;
}

export function Card({ className = '', children }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl shadow-card bg-paperOffWhite dark:bg-trustNavy/60 p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
