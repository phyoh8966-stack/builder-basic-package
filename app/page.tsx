"use client";

import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import Venue from "@/components/Venue";
import Gallery from "@/components/Gallery";

import LoveNote from "@/components/LoveNote";
import MusicPlayer from "@/components/MusicPlayer";
import { Phone } from "lucide-react";

export default function WeddingPage() {
  const scrollToInvitation = () => {
    document.getElementById("main-c ontent")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-stone-800 selection:bg-amber-100">
      {/* One-Page အပေါ်ဆုံး Hero Section (Countdown အပါအဝင်) */}
      <Hero onOpenInvitation={scrollToInvitation} isOpen={true} />

      {/* ဖိတ်ကြားလွှာနှင့် အချက်အလက်များ တစ်ဆက်တည်း (One-Page Flow) */}
      <div id="main-content">
        <InvitationCard />
        <Venue />
        <Gallery />

        <LoveNote />

        {/* အောက်ဆုံး Footer - Design By Surprise & Phone */}
        <footer className="mt-12 py-10 text-center border-t border-stone-200/60">
          <p className="font-serif italic text-sm tracking-widest text-stone-500">
            Design By <span className="font-semibold text-stone-800 not-italic">Golden Hour</span>
          </p>

          <div className="mt-2.5">
            <a
              href="tel:09970360380"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-amber-800 transition-colors duration-200"
            >
              <Phone className="h-3.5 w-3.5 text-amber-700/80" />
              <span>09-970360380</span>
            </a>
          </div>

          <div className="mx-auto mt-4 h-0.5 w-6 bg-amber-600/25 rounded-full" />
        </footer>
      </div>

      <MusicPlayer />
    </main>
  );
}