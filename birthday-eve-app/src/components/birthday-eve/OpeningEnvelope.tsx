"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/content";
import { FloatingDecor } from "./FloatingDecor";

type Props = {
  onOpen: () => void;
};

export function OpeningEnvelope({ onOpen }: Props) {
  const [phase, setPhase] = useState<"sealed" | "opening" | "letter">("sealed");

  function beginOpen() {
    if (phase !== "sealed") return;
    setPhase("opening");
    window.setTimeout(() => setPhase("letter"), 850);
    window.setTimeout(() => onOpen(), 2300);
  }

  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-10 paper-texture">
      <FloatingDecor dense />

      <AnimatePresence mode="wait">
        {phase !== "letter" ? (
          <motion.div
            key="envelope-stage"
            className="relative z-10 flex w-full max-w-sm flex-col items-center"
            exit={{ opacity: 0, y: -16 }}
          >
            <motion.p
              className="mb-3 max-w-sm text-center font-hand text-xl text-burgundy sm:text-2xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {siteConfig.opening.whisper}
            </motion.p>

            <p className="mb-8 max-w-sm text-center font-serif text-lg italic text-ink-soft">
              {siteConfig.opening.from}
            </p>

            <button
              type="button"
              onClick={beginOpen}
              className="relative w-full cursor-pointer border-0 bg-transparent p-0"
              aria-label={siteConfig.opening.cta}
              style={{ perspective: 900 }}
            >
              <div className="relative mx-auto aspect-[5/3.2] w-full overflow-visible">
                {/* Envelope body */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl border border-dusty-rose/35 bg-gradient-to-b from-[#fff8f3] to-[#f4d0d7] shadow-[0_18px_40px_rgba(134,45,66,0.18)]">
                  {/* Pocket / letter peek */}
                  <motion.div
                    className="absolute inset-x-[14%] top-[28%] h-[52%] rounded-md border border-burgundy/10 bg-[#fffaf4] px-3 pt-6 text-center shadow-sm"
                    animate={
                      phase === "opening"
                        ? { y: -18, opacity: 1 }
                        : { y: 8, opacity: 0.92 }
                    }
                    transition={{ duration: 0.55 }}
                  >
                    <p className="font-hand text-lg leading-tight text-burgundy">
                      {siteConfig.opening.envelopeLabel}
                    </p>
                  </motion.div>

                  {/* Bottom fold shading */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#e8b4be]/70 to-transparent" />
                </div>

                {/* Triangle flap */}
                <motion.div
                  className="absolute inset-x-0 top-0 z-20 origin-top"
                  style={{
                    height: "48%",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background: "linear-gradient(180deg, #f7c9d1 0%, #e59aaa 100%)",
                    boxShadow: "0 8px 18px rgba(134,45,66,0.18)",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                  animate={
                    phase === "opening"
                      ? { rotateX: -168 }
                      : { rotateX: 0 }
                  }
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    className="absolute inset-0 opacity-35"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.45), transparent 55%)",
                    }}
                  />
                </motion.div>

                {/* Wax seal */}
                <motion.div
                  className="absolute left-1/2 top-[34%] z-30 flex h-[4.25rem] w-[4.25rem] -translate-x-1/2 items-center justify-center rounded-full bg-seal text-2xl text-cream shadow-[0_8px_20px_rgba(134,45,66,0.45)]"
                  animate={
                    phase === "opening"
                      ? { scale: 0.2, opacity: 0, y: 28 }
                      : { scale: [1, 1.05, 1], opacity: 1, y: 0 }
                  }
                  transition={
                    phase === "opening"
                      ? { duration: 0.4 }
                      : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  ♥
                </motion.div>
              </div>
            </button>

            <p className="mt-4 font-hand text-base text-ink-soft">
              {phase === "sealed" ? "tap the seal ♡" : "opening for you…"}
            </p>

            {phase === "sealed" ? (
              <button type="button" onClick={beginOpen} className="btn-rose mt-5">
                {siteConfig.opening.cta}
              </button>
            ) : null}
          </motion.div>
        ) : (
          <motion.article
            key="letter-peek"
            className="relative z-10 w-full max-w-sm rounded-2xl border border-dusty-rose/40 bg-[#fffaf3] px-5 py-8 text-center shadow-[0_18px_40px_rgba(134,45,66,0.14)]"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            <p className="font-script text-3xl text-burgundy">For you, Navuu ♡</p>
            <p className="mt-3 font-hand text-xl text-ink">
              A whole little world of love is waiting inside…
            </p>
            <p className="mt-4 font-serif text-sm italic text-ink-soft">
              entering your Birthday Eve…
            </p>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
