"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";
import { FloatingDecor } from "./FloatingDecor";

type Props = {
  onContinue: () => void;
};

export function HeroSection({ onContinue }: Props) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-x-hidden overflow-y-visible px-4 py-10 paper-texture sm:py-14"
    >
      <FloatingDecor />

      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        aria-hidden
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-dusty-rose"
            style={{
              left: `${8 + (i * 5) % 84}%`,
              top: `${12 + (i * 7) % 60}%`,
              fontSize: `${0.7 + (i % 3) * 0.25}rem`,
            }}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: [0, 40, 90], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, delay: 0.15 + i * 0.05, ease: "easeOut" }}
          >
            ♡
          </motion.span>
        ))}
      </motion.div>

      <motion.h1
        className="relative z-10 max-w-[22rem] text-center font-display text-[1.65rem] leading-tight text-burgundy sm:max-w-lg sm:text-4xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="block font-script text-[2.15rem] text-dusty-rose sm:text-5xl">
          {siteConfig.hero.headingLine1}
        </span>
        <span className="mt-2 block">{siteConfig.hero.headingLine2}</span>
      </motion.h1>

      <motion.p
        className="relative z-10 mt-3 max-w-[20rem] text-center font-serif text-base italic text-ink-soft sm:mt-4 sm:max-w-md sm:text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        {siteConfig.hero.support}
      </motion.p>

      <div className="relative z-10 mt-8 flex h-[250px] w-full max-w-[22rem] items-center justify-center sm:mt-10 sm:h-[320px] sm:max-w-sm">
        {siteConfig.images.hero.map((photo, index) => (
          <motion.figure
            key={photo.src + photo.caption}
            className="polaroid absolute w-[40%] sm:w-[42%]"
            style={{
              zIndex: index + 1,
              left: `${10 + index * 18}%`,
              top: index === 1 ? "6%" : index === 0 ? "16%" : "20%",
              rotate: `${photo.rotate}deg`,
            }}
            initial={{ opacity: 0, y: 30, rotate: photo.rotate - 8 }}
            animate={{ opacity: 1, y: 0, rotate: photo.rotate }}
            transition={{ delay: 0.35 + index * 0.12, type: "spring", stiffness: 90 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-peach">
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="160px"
                className="object-cover"
                priority={index === 0}
              />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </div>

      <motion.button
        type="button"
        className="btn-rose relative z-10 mt-8"
        onClick={onContinue}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        {siteConfig.hero.cta}
      </motion.button>
    </section>
  );
}
