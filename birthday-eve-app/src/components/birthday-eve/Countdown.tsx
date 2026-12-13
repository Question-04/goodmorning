"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";

type Parts = { hours: number; minutes: number; seconds: number; done: boolean };

function getParts(targetMs: number): Parts {
  const diff = targetMs - Date.now();
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, done: true };
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds, done: false };
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex min-w-[4.6rem] flex-col items-center rounded-2xl border border-dusty-rose/40 bg-[#fffaf3] px-3 py-3 shadow-[0_8px_20px_rgba(134,45,66,0.1)]">
      <span className="font-display text-2xl tabular-nums text-burgundy sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 font-hand text-base text-ink-soft">{label}</span>
    </div>
  );
}

export function Countdown() {
  const targetMs = useMemo(
    () => new Date(siteConfig.dates.celebrationISO).getTime(),
    []
  );
  const [parts, setParts] = useState<Parts>(() => getParts(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => setParts(getParts(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return (
    <section id="countdown" className="scrapbook-section text-center">
      <motion.h2
        className="mb-6 font-script text-3xl text-burgundy sm:text-4xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {siteConfig.countdown.heading}
      </motion.h2>

      {parts.done ? (
        <motion.p
          className="font-hand text-2xl text-burgundy"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          {siteConfig.countdown.arrived}
        </motion.p>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
            <Card label="hours" value={parts.hours} />
            <Card label="minutes" value={parts.minutes} />
            <Card label="seconds" value={parts.seconds} />
          </div>
          <p className="font-serif text-lg italic text-ink-soft">
            {siteConfig.countdown.waiting}
          </p>
        </>
      )}
    </section>
  );
}
