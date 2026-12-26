"use client";

import { useState } from "react";
import { Newspaper, Calendar, ZoomIn, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function NewsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [activeNewsId, setActiveNewsId] = useState<number | null>(null);

  const featuredNews = t.news.items[0];
  const otherNews = t.news.items.slice(1);

  const activeItem =
    activeNewsId !== null
      ? t.news.items.find((item) => item.id === activeNewsId) ?? null
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      {/* Page Header */}
      <div className="mb-10">
        <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
          {t.news.tag}
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
          {t.news.title}
        </h1>
        <p className="text-slate-600 mt-2">{t.news.subtitle}</p>
      </div>

      {/* FEATURED PRESS CLIPPING CARD (Top Story with Click-to-Zoom Photo) */}
      {featuredNews && (
        <article className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden mb-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Newspaper Clipping / News Photo */}
          {featuredNews.image && (
            <div
              onClick={() => setActiveNewsId(featuredNews.id)}
              className="lg:col-span-5 bg-slate-100 relative cursor-pointer group overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200"
            >
              <img
                src={featuredNews.image}
                alt={featuredNews.title}
                className="w-full h-80 lg:h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex justify-center">
                <span className="inline-flex items-center gap-2 bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                  <ZoomIn className="w-4 h-4 bd-text-red" />
                  {t.news.zoomBtn}
                </span>
              </div>
            </div>
          )}

          {/* Right: Story Details */}
          <div
            className={`${
              featuredNews.image ? "lg:col-span-7" : "lg:col-span-12"
            } p-7 md:p-9 flex flex-col justify-center`}
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
              <span className="bd-bg-green text-white font-bold px-3 py-1 rounded-full">
                {t.news.featuredBadge}
              </span>
              <span className="bd-bg-red-soft bd-text-red font-bold px-3 py-1 rounded-full">
                {featuredNews.tag}
              </span>
              <span className="text-slate-500 font-semibold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 bd-text-red" />
                {featuredNews.date}
              </span>
            </div>

            <p className="text-xs font-extrabold bd-text-green uppercase tracking-wider mb-2">
              {featuredNews.source}
            </p>

            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug mb-4">
              {featuredNews.title}
            </h2>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              {featuredNews.summary}
            </p>

            {featuredNews.image && (
              <div>
                <button
                  onClick={() => setActiveNewsId(featuredNews.id)}
                  className="bd-bg-red text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm inline-flex items-center gap-2 cursor-pointer transition"
                >
                  <ZoomIn className="w-4 h-4" />
                  {t.news.zoomBtn}
                </button>
              </div>
            )}
          </div>
        </article>
      )}

      {/* OTHER NEWS & NOTICES */}
      <div className="space-y-5">
        {otherNews.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col sm:flex-row"
          >
            {/* Optional Photo Thumbnail if image path is added */}
            {item.image && (
              <div
                onClick={() => setActiveNewsId(item.id)}
                className="sm:w-60 h-48 sm:h-auto shrink-0 cursor-pointer group overflow-hidden relative bg-slate-100"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            )}

            <div className="p-6 flex-1">
              <div className="flex flex-wrap items-center gap-3 text-xs mb-2">
                <span className="bd-bg-red-soft bd-text-red font-bold px-2.5 py-1 rounded-full">
                  {item.tag}
                </span>
                <span className="text-slate-500 font-medium">{item.date}</span>
                {item.source && (
                  <span className="bd-text-green font-bold">• {item.source}</span>
                )}
              </div>

              <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Newspaper className="w-5 h-5 bd-text-green shrink-0" />
                <span>{item.title}</span>
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed">
                {item.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* FULL-SCREEN NEWSPAPER / NEWS PHOTO ZOOM MODAL */}
      {activeItem && activeItem.image && (
        <div
          onClick={() => setActiveNewsId(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="bd-bg-green text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold bd-text-gold uppercase">
                  {activeItem.source} • {activeItem.date}
                </p>
                <p className="text-sm font-extrabold line-clamp-1">
                  {activeItem.title}
                </p>
              </div>
              <button
                onClick={() => setActiveNewsId(null)}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[80vh] overflow-y-auto bg-slate-100 p-4 flex justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-auto rounded-xl shadow"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}