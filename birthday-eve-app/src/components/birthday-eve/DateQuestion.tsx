"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/content";

export function DateQuestion() {
  const [answer, setAnswer] = useState<"yes" | "think" | null>(null);

  return (
    <section id="rsvp" className="scrapbook-section text-center">
      <motion.h2
        className="mb-2 font-script text-3xl text-burgundy sm:text-4xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {siteConfig.rsvp.heading}
      </motion.h2>
      <p className="mb-6 font-serif text-lg italic text-ink-soft">{siteConfig.rsvp.question}</p>

      <div className="mx-auto flex max-w-sm flex-col gap-3">
        <button type="button" className="btn-rose" onClick={() => setAnswer("yes")}>
          {siteConfig.rsvp.yes}
        </button>
        <button type="button" className="btn-ghost" onClick={() => setAnswer("think")}>
          {siteConfig.rsvp.think}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {answer === "yes" ? (
          <motion.div
            key="yes"
            className="relative mt-6 overflow-hidden rounded-2xl border border-dusty-rose/40 bg-[#fffaf3] px-4 py-6"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-dusty-rose"
                  style={{ left: `${8 + (i * 6) % 84}%`, top: `${10 + (i % 5) * 16}%` }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: -30, opacity: [0, 1, 0] }}
                  transition={{ duration: 1.6, delay: i * 0.05 }}
                >
                  {i % 2 === 0 ? "♡" : "❀"}
                </motion.span>
              ))}
            </div>
            <p className="relative font-script text-[1.85rem] leading-tight text-burgundy sm:text-3xl">
              {siteConfig.rsvp.yesTitle}
            </p>
            <p className="relative mt-2 font-hand text-lg text-ink sm:text-xl">{siteConfig.rsvp.yesBody}</p>
          </motion.div>
        ) : null}

        {answer === "think" ? (
          <motion.p
            key="think"
            className="mt-6 font-hand text-xl text-burgundy"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {siteConfig.rsvp.thinkReply}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
