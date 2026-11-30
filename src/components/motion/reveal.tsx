"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

/**
 * SAFETY RULE: never animate opacity on content.
 * Blank-page bug was caused by opacity:0 before hydration.
 * Use y / scale only. Decorative layers may pulse opacity separately.
 */
const fadeUp: Variants = {
  hidden: { y: 18 },
  visible: {
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 22, mass: 0.8 },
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
  hidden: { scale: 0.985 },
  visible: {
    scale: 1,
    transition: { type: "spring", stiffness: 140, damping: 24 },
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

/** Always keep text readable even if a Motion style race occurs. */
const contentSafety = { opacity: 1 as const };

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
    return (
      <div className={className} data-kf-motion>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      data-kf-motion
      style={contentSafety}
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
    return (
      <div className={className} data-kf-motion>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      data-kf-motion
      style={contentSafety}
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
    return (
      <div className={className} data-kf-motion>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      data-kf-motion
      style={contentSafety}
      variants={variants}
    >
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
    return (
      <div className={classes} data-kf-motion>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={classes}
      data-kf-motion
      style={contentSafety}
      whileHover={{
        y: -5,
        scale: 1.01,
        transition: { type: "spring", stiffness: 320, damping: 24 },
      }}
      whileTap={{ scale: 0.985 }}
    >
      {children}
    </motion.div>
  );
}

/** Subtle press feedback for buttons/chips — no opacity. */
type PressableProps = {
  children: ReactNode;
  className?: string;
};

export function MotionPressable({ children, className }: PressableProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      data-kf-motion
      style={contentSafety}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}
