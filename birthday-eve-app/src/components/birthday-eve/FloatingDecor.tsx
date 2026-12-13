"use client";

import { motion, useReducedMotion } from "framer-motion";

const HEARTS = ["♡", "♥", "❀", "✦", "♡"];

export function FloatingDecor({ dense = false }: { dense?: boolean }) {
  const reduce = useReducedMotion();
  const count = dense ? 14 : 8;

  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const left = 6 + ((i * 17) % 88);
        const delay = (i % 7) * 0.7;
        const duration = 10 + (i % 5) * 2.2;
        const size = 0.85 + (i % 4) * 0.2;
        return (
          <motion.span
            key={i}
            className="absolute text-dusty-rose/50"
            style={{
              left: `${left}%`,
              bottom: "-8%",
              fontSize: `${size}rem`,
            }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: "-110vh",
              opacity: [0, 0.7, 0.7, 0],
              x: [0, i % 2 === 0 ? 18 : -18, 0],
              rotate: [0, i % 2 === 0 ? 20 : -20],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {HEARTS[i % HEARTS.length]}
          </motion.span>
        );
      })}
    </div>
  );
}
