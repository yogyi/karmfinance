"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

const fade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: easeOut },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "fadeUp" | "fade" | "scale";
  delay?: number;
  as?: keyof typeof motion;
} & Omit<HTMLMotionProps<"div">, "children" | "variants" | "initial" | "whileInView" | "animate">;

export function Reveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  ...props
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
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -40px 0px" }}
      transition={{ delay }}
      {...props}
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
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -32px 0px" }}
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
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.25, ease: easeOut } }}
      whileTap={{ scale: 0.99 }}
    >
      {children}
    </motion.div>
  );
}
