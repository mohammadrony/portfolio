'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay, ease: EASE_EDITORIAL }} className={className}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MotionHeroSection({ id, className = '', children }: { id?: string; className?: string; children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
      el.style.backgroundPosition = `center top, ${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };

    const handleMouseLeave = () => {
      el.style.backgroundPosition = '';
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <section id={id} ref={sectionRef} className={className}>
      {children}
    </section>
  );
}

export function MotionTimeline({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative space-y-5 pl-6">
      <div className="absolute left-0.5 top-2 bottom-2 w-[2px] rounded-full bg-[var(--accent)]/15 overflow-hidden" aria-hidden="true">
        <motion.div className="h-full w-full origin-top bg-[var(--accent)]" style={prefersReducedMotion ? { scaleY: 1 } : { scaleY }} />
      </div>
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left pointer-events-none bg-gradient-to-r from-[var(--accent)] via-[var(--accent-bright)] to-[var(--gold)]"
      style={{ scaleX }}
    />
  );
}
