"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/content";

export function InvitationReveal() {
  const [revealed, setRevealed] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  return (
    <section id="invitation" className="scrapbook-section text-center">
      <motion.h2
        className="mb-3 font-script text-3xl text-burgundy sm:text-4xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {siteConfig.invitation.heading}
      </motion.h2>
      <p className="mb-6 font-serif text-lg italic text-ink-soft">
        {siteConfig.invitation.support}
      </p>

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="sealed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="mx-auto max-w-sm"
          >
            <div className="relative mx-auto mb-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-dusty-rose/40 bg-gradient-to-br from-cream to-baby-pink shadow-[0_16px_36px_rgba(134,45,66,0.14)]">
              <div className="absolute inset-x-8 top-8 h-3 rounded-full bg-dusty-rose/70" />
              <div className="absolute left-1/2 top-5 h-8 w-14 -translate-x-1/2 rounded-md bg-burgundy/80" />
              <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 font-hand text-2xl text-burgundy">
                Official invitation ♡
              </p>
              <p className="absolute inset-x-0 bottom-4 font-serif text-sm italic text-ink-soft">
                tied with a pink ribbon…
              </p>
            </div>
            <button type="button" className="btn-rose" onClick={() => setRevealed(true)}>
              {siteConfig.invitation.cta}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-md"
          >
            <button
              type="button"
              className="group w-full overflow-hidden rounded-2xl border border-dusty-rose/35 bg-cream p-2 shadow-[0_16px_40px_rgba(134,45,66,0.14)]"
              onClick={() => setLightbox(true)}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                <Image
                  src={siteConfig.images.invitation}
                  alt="Navuu birthday invitation"
                  fill
                  sizes="(max-width: 640px) 90vw, 420px"
                  className="object-contain bg-[#fff8f0]"
                  priority
                />
              </div>
              <span className="mt-2 block font-hand text-lg text-burgundy group-active:opacity-70">
                tap to view full screen ♡
              </span>
            </button>

            <a
              href={siteConfig.images.invitation}
              download="Navuu-Birthday-Invitation.jpg"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost mt-4 inline-flex"
            >
              {siteConfig.invitation.openFull}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#5c3a42]/80 p-3 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            <motion.div
              className="relative max-h-[92dvh] w-full max-w-lg overflow-auto rounded-xl bg-cream p-2"
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.images.invitation}
                alt="Navuu birthday invitation full view"
                className="h-auto w-full"
              />
              <button
                type="button"
                className="btn-rose mt-3"
                onClick={() => setLightbox(false)}
              >
                Close ♡
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
