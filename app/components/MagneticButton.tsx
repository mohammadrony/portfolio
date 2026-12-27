'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { designSystem, classNames } from '@/lib/design-system';

interface MagneticButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  icon?: React.ReactNode;
  external?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  icon,
  external = false,
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.16);
    rawY.set(offsetY * 0.16);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseClass = classNames(
    'group relative overflow-hidden',
    variant === 'primary'
      ? designSystem.components.buttonPrimary
      : designSystem.components.buttonSecondary,
    disabled && 'opacity-60 cursor-not-allowed',
    className
  );

  // Text roll on hover: two stacked labels translating vertically on group-hover
  const labelContent = (
    <>
      <span className="relative inline-flex overflow-hidden leading-tight">
        <span
          className={classNames(
            'inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            !prefersReducedMotion && 'group-hover:-translate-y-full'
          )}
        >
          {children}
        </span>
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
          >
            {children}
          </span>
        )}
      </span>
      {icon && (
        <span className="inline-flex items-center shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block shrink-0"
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={baseClass}
          >
            {labelContent}
          </a>
        ) : (
          <Link href={href} className={baseClass}>
            {labelContent}
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseClass}
        >
          {labelContent}
        </button>
      )}
    </motion.div>
  );
}
