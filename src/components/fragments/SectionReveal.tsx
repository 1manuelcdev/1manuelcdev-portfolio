"use client";

import type { ReactNode } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";

export function SectionReveal({ children }: { children: ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={scope}
      viewport={{ once: true }}
      onViewportEnter={() => {
        if (scope.current && !reducedMotion) {
          animate(scope.current, { opacity: [0, 1] }, { duration: 0.45, ease: "easeOut" });
        }
      }}
    >
      {children}
    </motion.div>
  );
}
