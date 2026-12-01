"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { MotionConfig } from "motion/react";
import { friction, useStill } from "./ui";

const virtualScroll = (d: { deltaX: number; deltaY: number }) => {
  d.deltaX *= friction.drag;
  d.deltaY *= friction.drag;
  return true;
};

// Inertial scroll, so pinned moments and parallax read as one continuous take. Native scroll for reduced motion.
export default function Smooth({ children }: { children: React.ReactNode }) {
  const still = useStill();
  return (
    <MotionConfig reducedMotion="user">
      {still ? (
        children
      ) : (
        <ReactLenis root options={{ lerp: 0.085, wheelMultiplier: 0.9, anchors: true, virtualScroll }}>
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
