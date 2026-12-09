"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

const ALLOWED_IDS = ["pkg-01", "pkg-02", "pkg-03"];

export default function EditInvitationPage() {
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [notExist, setNotExist] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const [form, setForm] = useState({
    custom_slug: "",
    groom_short: "",
    bride_short: "",
    groom_hometown_mm: "",
    groom_parents_mm: "",
    groom_full_mm: "",
    bride_hometown_mm: "",
    bride_parents_mm: "",
    bride_full_mm: "",
    city_en: "",
    countdown_iso: "",
    date_display_en: "",
    date_card_display: "",
    time_display: "",
    venue_name: "",
    venue_address: "",
    maps_url: "",
    maps_query: "",
    kpay_name: "",
    love_note_title: "",
    love_note_body: "",
    hero_image: "",
    gallery_images: ["", "", "", ""],
    qr_image: "",
    music_url: "",
    footer_brand: "Surprise",
    footer_phone: "09-970360380",
  });

  useEffect(() => {
    async function load() {
      if (!ALLOWED_IDS.includes(id)) {
        setNotExist(true);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("invitations")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        setNotExist(true);
        setLoading(false);
        return;
      }

      const existingGallery = Array.isArray(data.gallery_images)
        ? data.gallery_images
        : [];
      setForm({
        custom_slug: data.custom_slug || id,
        groom_short: data.groom_short || "",
        bride_short: data.bride_short || "",
        groom_hometown_mm: data.groom_hometown_mm || "",
        groom_parents_mm: data.groom_parents_mm || "",
        groom_full_mm: data.groom_full_mm || "",
        bride_hometown_mm: data.bride_hometown_mm || "",
        bride_parents_mm: data.bride_parents_mm || "",
        bride_full_mm: data.bride_full_mm || "",
        city_en: data.city_en || "",
        countdown_iso: data.countdown_iso || "",
        date_display_en: data.date_display_en || "",
        date_card_display: data.date_card_display || "",
        time_display: data.time_display || "",
        venue_name: data.venue_name || "",
        venue_address: data.venue_address || "",
        maps_url: data.maps_url || "",
        maps_query: data.maps_query || "",
        kpay_name: data.kpay_name || "",
        love_note_title: data.love_note_title || "",
        love_note_body: data.love_note_body || "",
        hero_image: data.hero_image || "",
        gallery_images: [
          existingGallery[0] || "",
          existingGallery[1] || "",
          existingGallery[2] || "",
          existingGallery[3] || "",
        ],
        qr_image: data.qr_image || "",
        music_url: data.music_url || "",
        footer_brand: data.footer_brand || "Surprise",
        footer_phone: data.footer_phone || "09-970360380",
      });
      setLoading(false);
    }
    if (id) load();
  }, [id]);

  if (loading) {
    return <div className="p-10 text-center">ဖိတ်စာဒေတာ ဖွင့်နေပါသည်...</div>;
  }

  if (notExist) {
    notFound();
  }

  const cleanSlug = (val: string) =>
    val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const uploadFile = async (file: File, folder: string) => {
    const ext = file.name.split(".").pop();
    const filePath = `${id}/${folder}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("invitation-media")
      .upload(filePath, file, { upsert: true });

    if (error) {
      alert("Upload မအောင်မြင်ပါ: " + error.message);
      return null;
    }

    const { data } = supabase.storage
      .from("invitation-media")
      .getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSingleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "hero_image" | "qr_image" | "music_url"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    const url = await uploadFile(file, field);
    if (url) {
      setForm((prev) => ({ ...prev, [field]: url }));
    }
    setUploadingField(null);
  };

  const handleGalleryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(`gallery-${index}`);
    const url = await uploadFile(file, `gallery-${index + 1}`);
    if (url) {
      setForm((prev) => {
        const updated = [...prev.gallery_images];
        updated[index] = url;
        return { ...prev, gallery_images: updated };
      });
    }
    setUploadingField(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSlug = cleanSlug(form.custom_slug) || id;
    setSaving(true);
    const { error } = await supabase
      .from("invitations")
      .update({
        ...form,
        custom_slug: finalSlug,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    setSaving(false);
    if (error) {
      if (error.message.includes("duplicate") || error.message.includes("unique")) {
        alert("ဒီ Link နာမည်ကို အခြားဖိတ်စာမှာ သုံးထားပြီးသား ဖြစ်နေပါတယ် — နောက်တစ်မျိုး ပြောင်းပေးပါ။");
      } else {
        alert("သိမ်းဆည်းမှု မအောင်မြင်ပါ: " + error.message);
      }
    } else {
      setForm((prev) => ({ ...prev, custom_slug: finalSlug }));
      alert("ဖိတ်စာအချက်အလက်များ အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ!");
    }
  };

  const activeSlug = cleanSlug(form.custom_slug) || id;
  const inviteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/invite/${activeSlug}`
      : "";

  const copyLink = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-stone-100 py-8 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-8">
        <div className="border-b pb-5 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Basic Package Editor • Slot: {id}
          </span>
          <h1 className="text-2xl font-bold text-stone-800 mt-3">
            မင်္ဂလာဖိတ်စာ ပြင်ဆင်ရန်
          </h1>

          {/* Custom Link Slug Input */}
          <div className="mt-4 bg-amber-50/70 border border-amber-200 p-3.5 rounded-xl">
            <label className="block text-xs font-bold text-amber-900 mb-1">
              ဖိတ်စာ Link အမည် ပြောင်းရန် (အင်္ဂလိပ်စာလုံးသေးနှင့် - သာ သုံးပါ၊ ဥပမာ- phyo-and-khin)
            </label>
            <input
              type="text"
              value={form.custom_slug}
              onChange={(e) => setForm({ ...form, custom_slug: e.target.value })}
              placeholder="ဥပမာ- phyo-and-khin"
              className="w-full border border-amber-300 bg-white rounded-lg px-3 py-2 text-sm font-medium text-stone-800"
            />
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              readOnly
              value={inviteUrl}
              className="flex-1 text-sm bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-stone-600"
            />
            <button
              type="button"
              onClick={copyLink}
              className="px-4 py-2 bg-stone-800 text-white text-sm rounded-lg hover:bg-stone-700"
            >
              {copied ? "ကူးယူပြီး ✓" : "ဖိတ်စာလင့်ခ် ကူးယူရန်"}
            </button>
            <a
              href={`/invite/${activeSlug}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-amber-700 text-white text-sm rounded-lg text-center hover:bg-amber-600"
            >
              ဖိတ်စာကြည့်ရန် ↗
            </a>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* ၁။ Hero & Countdown */}
          <div className="bg-stone-50 p-4 rounded-xl space-y-3">
            <h2 className="font-bold text-stone-800 border-b pb-2">
              ၁။ အပေါ်ဆုံး စာမျက်နှာ (Hero &amp; Countdown)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သား အမည်တို (Eng)
                </label>
                <input
                  type="text"
                  value={form.groom_short}
                  onChange={(e) => setForm({ ...form, groom_short: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သမီး အမည်တို (Eng)
                </label>
                <input
                  type="text"
                  value={form.bride_short}
                  onChange={(e) => setForm({ ...form, bride_short: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  မြို့အမည် (Eng)
                </label>
                <input
                  type="text"
                  value={form.city_en}
                  onChange={(e) => setForm({ ...form, city_en: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Countdown အချိန် (YYYY-MM-DDTHH:MM:SS+06:30)
                </label>
                <input
                  type="text"
                  value={form.countdown_iso}
                  onChange={(e) => setForm({ ...form, countdown_iso: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">
                Hero ရက်စွဲနှင့် အချိန် စာသား (Eng)
              </label>
              <input
                type="text"
                value={form.date_display_en}
                onChange={(e) => setForm({ ...form, date_display_en: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* ၂။ မြန်မာ ဖိတ်ကြားလွှာကတ် */}
          <div className="bg-stone-50 p-4 rounded-xl space-y-3">
            <h2 className="font-bold text-stone-800 border-b pb-2">
              ၂။ မြန်မာ ဖိတ်ကြားလွှာကတ် (မိဘနှင့် မောင်နှံအမည်များ)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သား နေရပ်
                </label>
                <input
                  type="text"
                  value={form.groom_hometown_mm}
                  onChange={(e) => setForm({ ...form, groom_hometown_mm: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သား မိဘအမည်
                </label>
                <input
                  type="text"
                  value={form.groom_parents_mm}
                  onChange={(e) => setForm({ ...form, groom_parents_mm: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သား အမည်အပြည့်အစုံ (မြန်မာ)
                </label>
                <input
                  type="text"
                  value={form.groom_full_mm}
                  onChange={(e) => setForm({ ...form, groom_full_mm: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သမီး နေရပ်
                </label>
                <input
                  type="text"
                  value={form.bride_hometown_mm}
                  onChange={(e) => setForm({ ...form, bride_hometown_mm: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သမီး မိဘအမည်
                </label>
                <input
                  type="text"
                  value={form.bride_parents_mm}
                  onChange={(e) => setForm({ ...form, bride_parents_mm: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  သတို့သမီး အမည်အပြည့်အစုံ (မြန်မာ)
                </label>
                <input
                  type="text"
                  value={form.bride_full_mm}
                  onChange={(e) => setForm({ ...form, bride_full_mm: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* ၃။ ပွဲရက်၊ ခန်းမ၊ မြေပုံ နှင့် KBZPay */}
          <div className="bg-stone-50 p-4 rounded-xl space-y-3">
            <h2 className="font-bold text-stone-800 border-b pb-2">
              ၃။ ပွဲရက်၊ ခန်းမ၊ မြေပုံ နှင့် KBZPay
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  ကတ်ပေါ်မှ ရက်စွဲ
                </label>
                <input
                  type="text"
                  value={form.date_card_display}
                  onChange={(e) => setForm({ ...form, date_card_display: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  ပွဲအချိန်
                </label>
                <input
                  type="text"
                  value={form.time_display}
                  onChange={(e) => setForm({ ...form, time_display: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  ခန်းမအမည်
                </label>
                <input
                  type="text"
                  value={form.venue_name}
                  onChange={(e) => setForm({ ...form, venue_name: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  ခန်းမလိပ်စာ
                </label>
                <input
                  type="text"
                  value={form.venue_address}
                  onChange={(e) => setForm({ ...form, venue_address: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Google Maps Link
                </label>
                <input
                  type="text"
                  value={form.maps_url}
                  onChange={(e) => setForm({ ...form, maps_url: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  မြေပုံတွင် ရှာမည့် နေရာအမည် (Eng)
                </label>
                <input
                  type="text"
                  value={form.maps_query}
                  onChange={(e) => setForm({ ...form, maps_query: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  KBZPay အကောင့်အမည်
                </label>
                <input
                  type="text"
                  value={form.kpay_name}
                  onChange={(e) => setForm({ ...form, kpay_name: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* ၄။ ဓာတ်ပုံများ နှင့် နောက်ခံသီချင်း (Upload) */}
          <div className="bg-stone-50 p-4 rounded-xl space-y-4">
            <h2 className="font-bold text-stone-800 border-b pb-2">
              ၄။ ဓာတ်ပုံများ နှင့် နောက်ခံသီချင်း ပြောင်းရန်
            </h2>

            {/* Hero Background Image */}
            <div className="bg-white p-3 rounded-lg border">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                အပေါ်ဆုံး မျက်နှာဖုံးဓာတ်ပုံ (Hero Background)
              </label>
              <div className="flex items-center gap-3">
                <img
                  src={form.hero_image || "/hero-bg.jpg"}
                  alt="Hero preview"
                  className="h-16 w-24 object-cover rounded border"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleSingleUpload(e, "hero_image")}
                  className="text-xs text-stone-600"
                />
                {uploadingField === "hero_image" && (
                  <span className="text-xs text-amber-700 font-medium">တင်နေပါသည်...</span>
                )}
              </div>
            </div>

            {/* Gallery 4 Photos */}
            <div className="bg-white p-3 rounded-lg border space-y-2">
              <label className="block text-xs font-semibold text-stone-700">
                Gallery အမှတ်တရ ဓာတ်ပုံ (၄) ပုံ
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="flex items-center gap-2.5 border p-2 rounded-lg">
                    <img
                      src={form.gallery_images[idx] || `/gallery-${idx + 1}.jpg`}
                      alt={`Gallery ${idx + 1}`}
                      className="h-14 w-14 object-cover rounded border shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-stone-600 mb-1">
                        ပုံ ({idx + 1})
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleGalleryUpload(e, idx)}
                        className="text-[11px] text-stone-600 w-full"
                      />
                      {uploadingField === `gallery-${idx}` && (
                        <span className="text-[11px] text-amber-700">တင်နေပါသည်...</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* KBZPay QR Image */}
            <div className="bg-white p-3 rounded-lg border">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                KBZPay QR Code ဓာတ်ပုံ
              </label>
              <div className="flex items-center gap-3">
                <img
                  src={form.qr_image || "/kpay-qr.jpg"}
                  alt="KBZPay QR preview"
                  className="h-16 w-16 object-contain rounded border bg-stone-50"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleSingleUpload(e, "qr_image")}
                  className="text-xs text-stone-600"
                />
                {uploadingField === "qr_image" && (
                  <span className="text-xs text-amber-700 font-medium">တင်နေပါသည်...</span>
                )}
              </div>
            </div>

            {/* Background Music */}
            <div className="bg-white p-3 rounded-lg border">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                နောက်ခံသီချင်း (.mp3 ဖိုင်)
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <audio
                  controls
                  src={form.music_url || "/music.mp3"}
                  className="h-9 max-w-full"
                />
                <input
                  type="file"
                  accept="audio/mp3,audio/mpeg,audio/*"
                  onChange={(e) => handleSingleUpload(e, "music_url")}
                  className="text-xs text-stone-600"
                />
                {uploadingField === "music_url" && (
                  <span className="text-xs text-amber-700 font-medium">တင်နေပါသည်...</span>
                )}
              </div>
            </div>
          </div>

          {/* ၅။ အောက်ခြေ Studio နာမည် နှင့် ဖုန်းနံပါတ် */}
          <div className="bg-stone-50 p-4 rounded-xl space-y-3">
            <h2 className="font-bold text-stone-800 border-b pb-2">
              ၅။ အောက်ခြေ Credit နာမည် နှင့် ဖုန်းနံပါတ်
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Design By (Studio / အမည်)
                </label>
                <input
                  type="text"
                  value={form.footer_brand}
                  onChange={(e) => setForm({ ...form, footer_brand: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  ဆက်သွယ်ရန် ဖုန်းနံပါတ်
                </label>
                <input
                  type="text"
                  value={form.footer_phone}
                  onChange={(e) => setForm({ ...form, footer_phone: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving || uploadingField !== null}
            className="w-full py-3.5 bg-amber-700 text-white font-semibold rounded-xl hover:bg-amber-600 disabled:opacity-50"
          >
            {saving ? "သိမ်းဆည်းနေပါသည်..." : "ပြင်ဆင်မှုများ သိမ်းဆည်းရန် (Save Changes)"}
          </button>
        </form>
      </div>
    </div>
  );
}