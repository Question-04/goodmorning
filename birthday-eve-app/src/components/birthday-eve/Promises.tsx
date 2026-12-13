"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/content";

export function Promises() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="promises" className="scrapbook-section">
      <motion.h2
        className="mb-6 text-center font-script text-3xl text-burgundy sm:text-4xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {siteConfig.promises.heading}
      </motion.h2>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {siteConfig.promises.items.map((item, index) => {
          const isOpen = open === index;
          return (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              className="relative min-h-[7.5rem] overflow-hidden rounded-2xl border border-dusty-rose/40 bg-[#fffaf3] p-3 text-left shadow-[0_8px_22px_rgba(134,45,66,0.08)]"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {!isOpen ? (
                  <motion.div
                    key="front"
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="flex h-full flex-col items-start justify-center"
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="mt-2 font-hand text-lg leading-tight text-burgundy">
                      {item.title}
                    </span>
                    <span className="mt-2 font-serif text-xs italic text-ink-soft">tap to open ♡</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="back"
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="flex h-full flex-col justify-center"
                  >
                    <span className="font-hand text-base leading-snug text-ink">{item.detail}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
