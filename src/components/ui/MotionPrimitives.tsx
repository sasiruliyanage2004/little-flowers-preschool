'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

function useFinePointerEnabled(prefersReducedMotion: boolean | null): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  return enabled;
}

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Lightweight, reduced-motion-safe scroll reveal container using GPU spring physics.
 */
export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  y = 18,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ShowcaseFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  enableSpotlight?: boolean;
  showDotGrid?: boolean;
}

/**
 * Tier-1 flagship card surface with precision 1px champagne-gold gradient rim,
 * frosted glass depth, subtle architectural dot texture, and optional fine-pointer spotlight.
 */
export const ShowcaseFrame: React.FC<ShowcaseFrameProps> = ({
  children,
  className = '',
  innerClassName = 'p-6 sm:p-8 lg:p-10',
  delay = 0,
  enableSpotlight = true,
  showDotGrid = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointerEnabled(prefersReducedMotion);
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlightBg = useMotionTemplate`radial-gradient(480px circle at ${mouseX}px ${mouseY}px, rgb(var(--brand-accent) / 0.11), transparent 48%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || !enableSpotlight || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <motion.div
      ref={frameRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ type: 'spring', stiffness: 115, damping: 20, delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-4xl p-[1px] bg-gradient-to-br from-brand-accent/45 via-line to-brand-accent/20 shadow-[0_20px_54px_-20px_rgba(16,31,27,0.18)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.5)] ${className}`}
    >
      <div
        className={`relative h-full rounded-[calc(2rem-1px)] bg-surface/95 backdrop-blur-lg overflow-hidden ${innerClassName}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-brand-accent/[0.07] blur-3xl"
        />

        {showDotGrid && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [background-image:radial-gradient(rgb(var(--brand-accent))_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_65%_at_75%_40%,#000_20%,transparent_100%)]"
          />
        )}

        {finePointer && enableSpotlight && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: spotlightBg }}
          />
        )}

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
};

interface BeveledMediaFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  roundedClassName?: string;
  innerRoundedClassName?: string;
  showAura?: boolean;
}

/**
 * Architectural 1.5px champagne-gold bezel for authentic photography, video players,
 * and interactive maps — replaces chunky solid borders without applying image filters.
 */
export const BeveledMediaFrame: React.FC<BeveledMediaFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
  roundedClassName = 'rounded-[26px]',
  innerRoundedClassName = 'rounded-[24px]',
  showAura = false,
}) => (
  <div className={`relative group ${className}`}>
    {showAura && (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 rounded-[30px] bg-gradient-to-br from-brand-accent/25 via-brand-secondary/10 to-brand/20 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
      />
    )}
    <div
      className={`relative ${roundedClassName} p-[1.5px] bg-gradient-to-br from-[#E5C174]/85 via-line to-[#D6A84B]/50 shadow-[0_18px_46px_-14px_rgba(16,31,27,0.24)] dark:shadow-[0_22px_52px_-14px_rgba(0,0,0,0.58)]`}
    >
      <div
        className={`relative ${innerRoundedClassName} overflow-hidden bg-surface ring-1 ring-inset ring-black/5 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  </div>
);

interface TactileCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Tier-2 lightweight tactile card for grid items (milestones, learning domains, values).
 * Uses subtle top hairline shine and spring hover without heavy multi-layer backdrop blur.
 */
export const TactileCard: React.FC<TactileCardProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointerEnabled(prefersReducedMotion);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={finePointer ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 220, damping: 22, delay }}
      className={`relative bg-surface rounded-3xl border border-line hover:border-brand-accent/50 shadow-sm hover:shadow-xl transition-[border-color,box-shadow] duration-300 overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/45 to-transparent"
      />
      {children}
    </motion.div>
  );
};
