"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [cat, setCat] = useState<"all" | "tournaments" | "training" | "events">("all");

  const items = t.gallery.items.filter((item) =>
    cat === "all" ? true : item.cat === cat
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="mb-8">
        <span className="bd-text-red font-bold text-sm uppercase">{t.gallery.tag}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
          {t.gallery.title}
        </h1>
        <p className="text-slate-600 mt-2">{t.gallery.subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {(["all", "tournaments", "training", "events"] as const).map((key) => (
          <button
            key={key}
            onClick={() => setCat(key)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition cursor-pointer ${
              cat === key
                ? "bd-bg-green text-white"
                : "bg-white border border-slate-200 text-slate-700"
            }`}
          >
            {t.gallery.categories[key]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            style={{ background: item.gradient }}
            className="aspect-[4/3] rounded-2xl p-6 flex flex-col justify-between text-white shadow-md"
          >
            <ImageIcon className="w-8 h-8 opacity-70" />
            <p className="font-bold text-lg">{item.title}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500 mt-8">{t.gallery.photoNote}</p>
    </div>
  );
}