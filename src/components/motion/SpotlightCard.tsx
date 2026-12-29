"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltStrength?: number;
  style?: React.CSSProperties;
}

/**
 * Interactive cursor-tracking radial spotlight + subtle 3D spring tilt card.
 * GPU-accelerated via motion values (zero React re-renders on mousemove).
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(139, 188, 58, 0.16)",
  tiltStrength = 0,
  style,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const opacity = useMotionValue(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });
  const smoothOpacity = useSpring(opacity, { stiffness: 220, damping: 28 });

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);
    opacity.set(1);

    if (tiltStrength > 0) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawRotateX.set(-py * tiltStrength * 2);
      rawRotateY.set(px * tiltStrength * 2);
    }
  };

  const handleMouseLeave = () => {
    opacity.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        position: "relative",
        transformStyle: tiltStrength > 0 ? "preserve-3d" : undefined,
        rotateX: tiltStrength > 0 ? rotateX : undefined,
        rotateY: tiltStrength > 0 ? rotateY : undefined,
        ...style,
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background,
          opacity: smoothOpacity,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      {children}
    </motion.div>
  );
}
