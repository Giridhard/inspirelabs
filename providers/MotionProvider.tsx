"use client";

import { MotionConfig } from "framer-motion";
import { type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { easings } from "@/lib/easings";

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig
      reducedMotion={reduced ? "always" : "never"}
      transition={{ duration: 0.9, ease: easings.editorial }}
    >
      {children}
    </MotionConfig>
  );
}
