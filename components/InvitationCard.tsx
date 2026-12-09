"use client";

interface InvitationCardProps {
  groomHometownMm?: string;
  groomParentsMm?: string;
  groomFullMm?: string;
  brideHometownMm?: string;
  brideParentsMm?: string;
  brideFullMm?: string;
  dateCardDisplay?: string;
  timeDisplay?: string;
  venueName?: string;
  venueAddress?: string;
}

export default function InvitationCard({
  groomHometownMm = "မကွေးမြို့နေ",
  groomParentsMm = "ဦးသိန်းဇော် + ဒေါ်ခင်မာလာ တို့၏သား",
  groomFullMm = "မောင်ဇေယျာဖြိုး",
  brideHometownMm = "မကွေးမြို့နေ",
  brideParentsMm = "ဦးမြင့်နိုင် + ဒေါ်အေးသန္တာ တို့၏သမီး",
  brideFullMm = "မနွယ်နီအောင် (ခ) မပန်းအိဖြူ",
  dateCardDisplay = "25. DECEMBER. 2026",
  timeDisplay = "8:00 AM - 12:00 PM",
  venueName = "နန်းထိုက်သူ ဟိုတယ် (Nan Htike Thu Hotel)",
  venueAddress = "ကမ်းနားလမ်း၊ မကွေးမြို့",
}: InvitationCardProps) {
  return (
    <section className="flex justify-center items-center py-12 px-4 bg-[#fdfbf7]">
      <div className="relative max-w-lg w-full bg-[#fcfaf6] border-[6px] border-double border-[#2c2c2c] p-6 sm:p-10 text-center text-neutral-800 shadow-2xl rounded-sm">
        <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 mb-2 leading-snug">
          စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဖိတ်ကြားလွှာ
        </h2>

        <div className="flex justify-center items-center my-3 text-neutral-500">
          <span className="h-[1px] w-12 bg-neutral-400"></span>
          <span className="mx-3 text-sm">❦</span>
          <span className="h-[1px] w-12 bg-neutral-400"></span>
        </div>

        <p className="text-xs sm:text-sm font-semibold text-neutral-700 mb-4 tracking-wide">
          အနန္တောအနန္တငါးပါးဦးထိပ်ထားလျက်
        </p>

        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-4">
          <p className="text-xs sm:text-sm text-neutral-600">{groomHometownMm}</p>
          <p className="font-semibold text-neutral-900">{groomParentsMm}</p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            {groomFullMm}
          </h3>
        </div>

        <p className="font-bold text-sm my-1 text-neutral-700">နှင့်</p>

        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="text-xs sm:text-sm text-neutral-600">{brideHometownMm}</p>
          <p className="font-semibold text-neutral-900">{brideParentsMm}</p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            {brideFullMm}
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
          တို့ကို နှစ်ဖက်မိဘတို့ဝတ်တရားရှိသည်နှင့်အညီ စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဆောင်နှင်းပေးမည်ဖြစ်ပါသဖြင့် ဂုဏ်သရေရှိလူကြီးမင်းတို့အား တက်ရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်သောလူကြီးမိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
        </p>

        <div className="flex justify-center items-center my-4 text-neutral-500">
          <span className="h-[1px] w-16 bg-neutral-400"></span>
          <span className="mx-2 text-xs">◆</span>
          <span className="h-[1px] w-16 bg-neutral-400"></span>
        </div>

        <div className="space-y-3 text-neutral-800">
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">📅</span>
            <span className="font-bold tracking-wider text-base sm:text-lg">
              {dateCardDisplay}
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">🕒</span>
            <span className="font-semibold text-sm sm:text-base text-neutral-700">
              {timeDisplay}
            </span>
          </div>
          <div className="pt-2">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg">📍</span>
              <p className="font-bold text-sm sm:text-base text-neutral-900">
                မင်္ဂလာကျင်းပမည့်နေရာ- {venueName}
              </p>
            </div>
            <p className="text-xs text-neutral-600 mt-0.5">{venueAddress}</p>
          </div>
        </div>
      </div>
    </section>
  );
}