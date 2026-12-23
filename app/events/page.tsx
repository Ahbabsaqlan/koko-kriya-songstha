"use client";

import { useState } from "react";
import { Calendar, MapPin, Award, Camera } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function EventsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [filter, setFilter] = useState<"all" | "upcoming" | "completed">("all");

  const filtered = t.events.items.filter((item) =>
    filter === "all" ? true : item.status === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="mb-10">
        <span className="bd-text-red font-bold text-sm uppercase">{t.events.tag}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
          {t.events.title}
        </h1>
        <p className="text-slate-600 mt-2">{t.events.subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {(["all", "upcoming", "completed"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition cursor-pointer ${
              filter === tab
                ? "bd-bg-green text-white"
                : "bg-white border border-slate-200 text-slate-700"
            }`}
          >
            {t.events[tab]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between"
          >
            <div
              style={{ background: event.gradient }}
              className="h-44 p-5 flex flex-col justify-between text-white"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20">
                  {event.category}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bd-bg-red text-white">
                  {event.status === "upcoming" ? t.events.upcoming : t.events.completed}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-white/80">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Camera className="w-4 h-4 bd-text-gold" />
                  {t.events.photoLabel}
                </span>
                <span className="font-bold bd-text-gold">{event.format}</span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-2">{event.title}</h2>
              <p className="text-sm text-slate-600 mb-4">{event.description}</p>
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex flex-wrap gap-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 bd-text-red" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 bd-text-green" /> {event.location}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bd-text-green font-bold">
                  <Award className="w-4 h-4 bd-text-red" /> {event.highlight}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}