"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";

/**
 * Buttery smooth scrolling (Lenis) + global motion settings.
 * - Anchor links (#projects etc.) glide instead of jumping, offset for the fixed navbar.
 * - Users with "reduce motion" turned on get native scrolling and no transform animations.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          anchors: { offset: -96 },
          respectReducedMotion: true,
        }}
      />
      {children}
    </MotionConfig>
  );
}
