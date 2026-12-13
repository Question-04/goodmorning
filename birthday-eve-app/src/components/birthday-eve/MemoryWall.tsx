"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";

const rotates = [-4, 3, -2, 5, -3, 2];

export function MemoryWall() {
  return (
    <section id="memories" className="scrapbook-section">
      <motion.h2
        className="mb-2 text-center font-script text-3xl text-burgundy sm:text-4xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Little pieces of us ♡
      </motion.h2>
      <p className="mb-7 text-center font-serif text-base italic text-ink-soft">
        Our story, tucked into Polaroids…
      </p>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
        {siteConfig.images.memories.map((memory, index) => (
          <motion.figure
            key={memory.caption}
            className="polaroid w-full"
            style={{ rotate: `${rotates[index % rotates.length]}deg` }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-peach">
              <Image
                src={memory.src}
                alt={memory.caption}
                fill
                sizes="(max-width: 640px) 45vw, 280px"
                className="object-cover"
              />
            </div>
            <figcaption>
              {memory.caption}
              <span className="mt-1 block font-serif text-[0.72rem] italic leading-snug text-ink-soft sm:text-sm">
                {memory.note}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
