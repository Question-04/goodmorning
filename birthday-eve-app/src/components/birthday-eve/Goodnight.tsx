"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/content";

export function Goodnight() {
  const [kissed, setKissed] = useState(false);

  return (
    <section
      id="goodnight"
      className="relative mt-2 overflow-hidden px-4 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] pt-12"
      style={{
        background:
          "linear-gradient(180deg, #6b2438 0%, #862d42 42%, #4a1828 78%, #2c0f1a 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-[#fff8f0]/80"
            style={{
              left: `${(i * 13) % 96}%`,
              top: `${8 + (i * 9) % 70}%`,
              fontSize: `${0.45 + (i % 3) * 0.2}rem`,
            }}
          >
            ✦
          </span>
        ))}
        <span className="absolute right-[12%] top-[14%] text-5xl text-[#ffe4d6]">☾</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md text-center">
        {siteConfig.goodnight.lines.map((line, index) => (
          <motion.p
            key={line}
            className={`mb-4 px-1 leading-relaxed text-[#fff8f0] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] ${
              index === 0 || index >= 3
                ? "font-hand text-[1.35rem] sm:text-2xl"
                : "font-serif text-base italic sm:text-lg"
            }`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            {line}
          </motion.p>
        ))}

        <motion.button
          type="button"
          className="mt-5 inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full border-0 bg-[#fff8f0] px-5 py-3 font-hand text-xl text-[#862d42] shadow-[0_10px_24px_rgba(0,0,0,0.25)]"
          onClick={() => setKissed(true)}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {siteConfig.goodnight.kissCta}
        </motion.button>

        <AnimatePresence>
          {kissed ? (
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-1/3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 text-2xl"
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: (i - 6) * 28,
                    y: -80 - (i % 4) * 30,
                    opacity: 0,
                    rotate: (i % 2 === 0 ? 1 : -1) * 25,
                  }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                >
                  {i % 2 === 0 ? "💋" : "♡"}
                </motion.span>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>

        <p className="mt-10 font-hand text-lg text-[#fff8f0] sm:text-xl">
          {siteConfig.goodnight.footer}
        </p>
        <p className="mt-1 font-script text-2xl text-[#ffe4d6]">{siteConfig.goodnight.sign}</p>
      </div>
    </section>
  );
}
