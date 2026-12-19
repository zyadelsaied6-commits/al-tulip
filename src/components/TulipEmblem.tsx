import { motion } from 'framer-motion';

interface TulipEmblemProps {
  className?: string;
  strokeColor?: string;
  animateDraw?: boolean;
}

export function TulipEmblem({
  className = 'w-12 h-12',
  strokeColor = '#C59B4E',
  animateDraw = true,
}: TulipEmblemProps) {
  const pathProps = animateDraw
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
      }
    : {
        initial: { pathLength: 1, opacity: 1 },
        animate: { pathLength: 1, opacity: 1 },
      };

  return (
    <svg
      viewBox="0 0 64 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <motion.path
        d="M32 42 C24 30, 24 14, 32 6 C40 14, 40 30, 32 42 Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        {...pathProps}
      />
      {/* Left petal */}
      <motion.path
        d="M32 42 C20 39, 13 28, 16 14 C23 19, 27 28, 32 42 Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        {...pathProps}
      />
      {/* Right petal */}
      <motion.path
        d="M32 42 C44 39, 51 28, 48 14 C41 19, 37 28, 32 42 Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        {...pathProps}
      />
      {/* Stem */}
      <motion.path
        d="M32 42 L32 70"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
        {...pathProps}
      />
      {/* Left leaf */}
      <motion.path
        d="M32 62 C23 60, 17 53, 16 45 C24 47, 29 53, 32 62 Z"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={{ duration: 0.75, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        {...pathProps}
      />
      {/* Right leaf */}
      <motion.path
        d="M32 62 C41 60, 47 53, 48 45 C40 47, 35 53, 32 62 Z"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={{ duration: 0.75, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        {...pathProps}
      />
    </svg>
  );
}
