import { ReactNode, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface Scroll3DRevealProps {
  children: ReactNode;
  className?: string;
  variant?: 'section' | 'card';
}

/**
 * Wrapper com animação 3D contínua vinculada ao scroll.
 * Funciona nos dois sentidos: ao rolar para baixo e ao subir a página.
 */
export function Scroll3DReveal({
  children,
  className = '',
  variant = 'section',
}: Scroll3DRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  });

  const isCard = variant === 'card';

  const rotateX = useTransform(
    smoothProgress,
    [0, 0.16, 0.84, 1],
    isCard ? [10, 0, 0, -9] : [7, 0, 0, -6]
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.16, 0.84, 1],
    isCard ? [0.94, 1, 1, 0.95] : [0.96, 1, 1, 0.97]
  );
  const y = useTransform(
    smoothProgress,
    [0, 0.16, 0.84, 1],
    isCard ? [22, 0, 0, -18] : [18, 0, 0, -14]
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.86, 1],
    [0.42, 1, 1, 0.45]
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ perspective: '1100px' }}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
