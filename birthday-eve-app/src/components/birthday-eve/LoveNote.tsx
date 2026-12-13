"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/content";

export function LoveNote() {
  const paragraphs = siteConfig.loveNote.body.split("\n\n");

  return (
    <section id="love-note" className="scrapbook-section">
      <motion.article
        className="relative overflow-hidden rounded-[1.4rem] border border-dusty-rose/35 bg-[#fffaf3] px-5 py-7 shadow-[0_16px_40px_rgba(134,45,66,0.1)] sm:px-8"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <div className="pointer-events-none absolute -right-2 top-3 text-3xl opacity-70" aria-hidden>
          🎀
        </div>
        <div className="pointer-events-none absolute -left-1 bottom-8 text-2xl opacity-60" aria-hidden>
          ❀
        </div>

        <h2 className="mb-5 text-center font-script text-3xl text-burgundy sm:text-4xl">
          {siteConfig.loveNote.heading}
        </h2>

        <div className="space-y-4 font-hand text-[1.35rem] leading-snug text-ink sm:text-[1.45rem]">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="whitespace-pre-wrap">
              {p}
            </p>
          ))}
        </div>

        <p className="mt-8 whitespace-pre-wrap text-right font-hand text-xl text-burgundy">
          {siteConfig.loveNote.signOff}
        </p>
      </motion.article>

      <motion.div
        className="mt-6 flex flex-col items-center gap-1 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        animate={{ y: [0, 6, 0] }}
        transition={{ y: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } }}
      >
        <p className="font-hand text-xl text-burgundy">{siteConfig.loveNote.moreHint}</p>
        <ChevronDown className="h-5 w-5 text-dusty-rose" aria-hidden />
      </motion.div>
    </section>
  );
}
