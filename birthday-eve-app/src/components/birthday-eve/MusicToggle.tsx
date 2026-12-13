"use client";

import { useEffect, useRef, useState } from "react";
import { Disc3, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/content";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new Audio(siteConfig.music.src);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    const onCanPlay = () => setReady(true);
    const onError = () => setReady(false);
    audio.addEventListener("canplaythrough", onCanPlay);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("canplaythrough", onCanPlay);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio || !ready) return;
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!ready}
      aria-pressed={playing}
      aria-label={playing ? "Pause music" : "Play music"}
      title={ready ? (playing ? "Pause" : "Play soft music") : "Add romantic.mp3 to enable music"}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(0.85rem,env(safe-area-inset-right))] z-50 flex h-11 w-11 items-center justify-center rounded-full border border-dusty-rose/40 bg-[#fff8f0]/95 text-burgundy shadow-[0_10px_24px_rgba(134,45,66,0.2)] backdrop-blur-sm disabled:opacity-40 sm:h-12 sm:w-12"
    >
      {playing ? <Disc3 className="h-5 w-5 animate-spin [animation-duration:3s]" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
