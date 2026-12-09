"use client";

import { useEffect, useRef, useState } from "react";
import { Music } from "lucide-react";

interface MusicPlayerProps {
  musicUrl?: string;
}

export default function MusicPlayer({ musicUrl }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => console.log("Audio play error:", err));
    }
  };

  return (
    <>
      <audio
        id="bg-audio"
        ref={audioRef}
        src={musicUrl || "/music.mp3"}
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "သီချင်းပိတ်ရန်" : "သီချင်းနားဆင်ရန် နှိပ်ပါ"}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#FCF9F2]/95 px-4 py-2.5 text-xs font-medium text-stone-800 shadow-lg backdrop-blur-sm transition hover:scale-105 hover:border-[#D4AF37]"
      >
        <span>{isPlaying ? "သီချင်းဖွင့်ထားပါသည်" : "သီချင်းနားဆင်ရန် နှိပ်ပါ"}</span>
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AF37] text-white ${
            isPlaying ? "animate-pulse" : ""
          }`}
        >
          <Music size={14} />
        </span>
      </button>
    </>
  );
}