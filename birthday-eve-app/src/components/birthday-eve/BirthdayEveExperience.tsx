"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OpeningEnvelope } from "./OpeningEnvelope";
import { HeroSection } from "./HeroSection";
import { LoveNote } from "./LoveNote";
import { Countdown } from "./Countdown";
import { Promises } from "./Promises";
import { MemoryWall } from "./MemoryWall";
import { InvitationReveal } from "./InvitationReveal";
import { DateQuestion } from "./DateQuestion";
import { Goodnight } from "./Goodnight";
import { MusicToggle } from "./MusicToggle";

export function BirthdayEveExperience() {
  const [opened, setOpened] = useState(false);

  function handleOpen() {
    setOpened(true);
    window.setTimeout(() => {
      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  function scrollToNote() {
    document.getElementById("love-note")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="relative min-h-[100dvh] bg-cream text-ink">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="opening"
            exit={{ opacity: 0, scale: 1.02, filter: "blur(6px)" }}
            transition={{ duration: 0.55 }}
          >
            <OpeningEnvelope onOpen={handleOpen} />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <HeroSection onContinue={scrollToNote} />
            <LoveNote />
            <Countdown />
            <Promises />
            <MemoryWall />
            <InvitationReveal />
            <DateQuestion />
            <Goodnight />
            <MusicToggle />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
