"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  /**
   * Animation delay in seconds (default: 0)
   */
  delay?: number;
  /**
   * Animation duration in seconds (default: 0.6)
   */
  duration?: number;
  /**
   * Vertical distance to translate from (default: 50px)
   */
  translateY?: number;
  /**
   * Whether to include scale animation (default: false)
   */
  includeScale?: boolean;
  /**
   * Initial scale value (default: 0.95)
   */
  initialScale?: number;
  /**
   * CSS class name for the wrapper
   */
  className?: string;
}

/**
 * AnimatedSection - A reusable component for scroll-based animations
 * 
 * Animates child content when it enters the viewport using Framer Motion's whileInView.
 * Perfect for sections that should reveal themselves as users scroll.
 * 
 * Features:
 * - Natural browser scrolling (no custom scroll handlers)
 * - Animates once per section (no re-animations on scroll back)
 * - GPU-accelerated transforms for smooth 60fps animations
 * - Customizable delay, duration, and animation properties
 * 
 * @example
 * ```tsx
 * <AnimatedSection>
 *   <YourComponent />
 * </AnimatedSection>
 * ```
 * 
 * @example With custom settings
 * ```tsx
 * <AnimatedSection delay={0.2} includeScale={true} translateY={30}>
 *   <YourComponent />
 * </AnimatedSection>
 * ```
 */
export function AnimatedSection({
  children,
  delay = 0,
  duration = 0.6,
  translateY = 50,
  includeScale = false,
  initialScale = 0.95,
  className = "",
}: AnimatedSectionProps) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: translateY,
        ...(includeScale && { scale: initialScale }),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        ...(includeScale && { scale: 1 }),
      }}
      viewport={{
        once: true, // Animation runs only once
        margin: "-100px", // Trigger animation 100px before element enters viewport
      }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // Custom easing for smooth feel
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * AnimatedSectionGroup - Wrapper for staggered animations
 * 
 * Use this to wrap multiple AnimatedSections that should animate
 * in sequence with automatic staggering.
 * 
 * @example
 * ```tsx
 * <AnimatedSectionGroup staggerDelay={0.2}>
 *   <AnimatedSection><Component1 /></AnimatedSection>
 *   <AnimatedSection><Component2 /></AnimatedSection>
 *   <AnimatedSection><Component3 /></AnimatedSection>
 * </AnimatedSectionGroup>
 * ```
 */
export function AnimatedSectionGroup({
  children,
  staggerDelay = 0.15,
  className = "",
}: {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        staggerChildren: staggerDelay,
      }}
    >
      {children}
    </motion.div>
  );
}
