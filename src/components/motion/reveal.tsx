"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Slide only — never opacity:0, so the page cannot go blank. */
const fadeUp: Variants = {
  hidden: { y: 18 },
  visible: {
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const fade: Variants = {
  hidden: { y: 10 },
  visible: {
    y: 0,
    transition: { duration: 0.4, ease: easeOut },
  },
};

const scaleIn: Variants = {
  hidden: { scale: 0.98 },
  visible: {
    scale: 1,
    transition: { duration: 0.45, ease: easeOut },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "fadeUp" | "fade" | "scale";
};

export function Reveal({
  children,
  className,
  variant = "fadeUp",
}: RevealProps) {
  const reduce = useReducedMotion();
  const variants =
    variant === "fade" ? fade : variant === "scale" ? scaleIn : fadeUp;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
};

export function Stagger({ children, className }: StaggerProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  variant?: "fadeUp" | "fade" | "scale";
};

export function StaggerItem({
  children,
  className,
  variant = "fadeUp",
}: StaggerItemProps) {
  const reduce = useReducedMotion();
  const variants =
    variant === "fade" ? fade : variant === "scale" ? scaleIn : fadeUp;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

type MotionCardProps = {
  children: ReactNode;
  className?: string;
};

export function MotionCard({ children, className }: MotionCardProps) {
  const reduce = useReducedMotion();
  const classes = cn(className);

  if (reduce) {
    return <div className={classes}>{children}</div>;
  }

  return (
    <motion.div
      className={classes}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: easeOut } }}
      whileTap={{ scale: 0.99 }}
    >
      {children}
    </motion.div>
  );
}
