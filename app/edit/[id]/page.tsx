import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import Venue from "@/components/Venue";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import MusicPlayer from "@/components/MusicPlayer";
import { Phone } from "lucide-react";

export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const { data: invite } = await supabase
    .from("invitations")
    .select("groom_short, bride_short, date_display_en, hero_image")
    .or(`id.eq.${id},custom_slug.eq.${id}`)
    .single();

  if (!invite) {
    return {
      title: "Wedding Invitation",
    };
  }

  const title = `${invite.groom_short} & ${invite.bride_short} | Wedding Invitation`;
  const description = `Together with our families, ${invite.groom_short} & ${invite.bride_short} invite you to our wedding celebration (${invite.date_display_en || ""}).`;
  const ogImage = invite.hero_image || "/hero-bg.jpg";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${invite.groom_short} & ${invite.bride_short}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function DynamicWeddingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: invite, error } = await supabase
    .from("invitations")
    .select("*")
    .or(`id.eq.${id},custom_slug.eq.${id}`)
    .single();

  if (error || !invite) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-stone-800 selection:bg-amber-100">
      <Hero
        isOpen={true}
        groomShort={invite.groom_short}
        brideShort={invite.bride_short}
        cityEn={invite.city_en}
        dateDisplayEn={invite.date_display_en}
        countdownIso={invite.countdown_iso}
        heroImage={invite.hero_image}
      />

      <div id="main-content">
        <InvitationCard
          groomHometownMm={invite.groom_hometown_mm}
          groomParentsMm={invite.groom_parents_mm}
          groomFullMm={invite.groom_full_mm}
          brideHometownMm={invite.bride_hometown_mm}
          brideParentsMm={invite.bride_parents_mm}
          brideFullMm={invite.bride_full_mm}
          dateCardDisplay={invite.date_card_display}
          timeDisplay={invite.time_display}
          venueName={invite.venue_name}
          venueAddress={invite.venue_address}
        />

        <Venue
          venueName={invite.venue_name}
          venueAddress={invite.venue_address}
          mapsUrl={invite.maps_url}
          mapsQuery={invite.maps_query}
          kpayName={invite.kpay_name}
          qrImage={invite.qr_image}
        />

        <Gallery images={invite.gallery_images} />

        <LoveNote title={invite.love_note_title} body={invite.love_note_body} />

        <footer className="mt-12 py-10 text-center border-t border-stone-200/60">
          <p className="font-serif italic text-sm tracking-widest text-stone-500">
            Design By{" "}
            <span className="font-semibold text-stone-800 not-italic">
              {invite.footer_brand || "Surprise"}
            </span>
          </p>

          {(invite.footer_phone || "09-970360380") && (
            <div className="mt-2.5">
              <a
                href={`tel:${(invite.footer_phone || "09-970360380").replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-amber-800 transition-colors duration-200"
              >
                <Phone className="h-3.5 w-3.5 text-amber-700/80" />
                <span>{invite.footer_phone || "09-970360380"}</span>
              </a>
            </div>
          )}

          <div className="mx-auto mt-4 h-0.5 w-6 bg-amber-600/25 rounded-full" />
        </footer>
      </div>

      <MusicPlayer musicUrl={invite.music_url} />
    </main>
  );
}