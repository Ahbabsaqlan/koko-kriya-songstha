"use client";

import { useState } from "react";
import {
  Camera,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  ZoomIn,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [cat, setCat] = useState<"all" | "tournaments" | "training" | "events">(
    "all"
  );
  const [activePhotoId, setActivePhotoId] = useState<number | null>(null);
  const [activeNewsId, setActiveNewsId] = useState<number | null>(null);

  const items = t.gallery.items.filter((item) =>
    cat === "all" ? true : item.cat === cat
  );

  const activePhoto =
    activePhotoId !== null
      ? items.find((item) => item.id === activePhotoId) ?? null
      : null;

  const newsWithPhotos = t.news.items.filter((item) => Boolean(item.image));

  const activeNews =
    activeNewsId !== null
      ? newsWithPhotos.find((item) => item.id === activeNewsId) ?? null
      : null;

  const navigateLightbox = (direction: "prev" | "next") => {
    if (activePhotoId === null || items.length === 0) return;
    const currentIndex = items.findIndex((p) => p.id === activePhotoId);
    const nextIndex =
      direction === "next"
        ? (currentIndex + 1) % items.length
        : (currentIndex - 1 + items.length) % items.length;
    setActivePhotoId(items[nextIndex].id);
  };

  const navigateNewsLightbox = (direction: "prev" | "next") => {
    if (activeNewsId === null || newsWithPhotos.length === 0) return;
    const currentIndex = newsWithPhotos.findIndex((n) => n.id === activeNewsId);
    const nextIndex =
      direction === "next"
        ? (currentIndex + 1) % newsWithPhotos.length
        : (currentIndex - 1 + newsWithPhotos.length) % newsWithPhotos.length;
    setActiveNewsId(newsWithPhotos[nextIndex].id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-14 space-y-20">
      {/* 1. EVENTS & ACADEMY PHOTO GALLERY */}
      <section>
        <div className="mb-8">
          <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
            {t.gallery.tag}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
            {t.gallery.title}
          </h1>
          <p className="text-slate-600 mt-2">{t.gallery.subtitle}</p>
        </div>

        {/* Filter Pills */}
        <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm mb-8">
          {(["all", "tournaments", "training", "events"] as const).map((key) => (
            <button
              key={key}
              onClick={() => setCat(key)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                cat === key
                  ? "bd-bg-green text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.gallery.categories[key]}
            </button>
          ))}
        </div>

        {/* Photo Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhotoId(item.id)}
              style={!item.image ? { background: item.gradient } : undefined}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Camera className="w-16 h-16 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                </div>
              )}

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(2, 27, 20, 0.92) 0%, rgba(2, 27, 20, 0.25) 48%, rgba(0, 0, 0, 0.15) 100%)",
                }}
              />

              {/* Category Pill */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-black/35 backdrop-blur-md border border-white/25">
                  {
                    t.gallery.categories[
                      item.cat as "tournaments" | "training" | "events"
                    ]
                  }
                </span>
              </div>

              {/* "+" Expand Button */}
              <span className="absolute bottom-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-slate-900 shadow-md flex items-center justify-center group-hover:scale-110 transition">
                <Plus className="w-4 h-4" />
              </span>

              {/* Title & Caption */}
              <div className="absolute bottom-4 left-4 right-16">
                <h2 className="text-lg font-extrabold text-white leading-snug mb-0.5">
                  {item.title}
                </h2>
                <p className="text-xs text-white/80 line-clamp-1">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. NEWS & PRESS CLIPPINGS PHOTO GALLERY */}
      {newsWithPhotos.length > 0 && (
        <section className="pt-10 border-t border-slate-200">
          <div className="mb-8">
            <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
              {t.news.tag}
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold bd-text-green mt-1">
              {t.news.title}
            </h2>
            <p className="text-slate-600 mt-2">{t.news.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsWithPhotos.map((newsItem) => (
              <div
                key={newsItem.id}
                onClick={() => setActiveNewsId(newsItem.id)}
                className="group bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-2xl overflow-hidden cursor-pointer transition-all duration-500 flex flex-col"
              >
                <div className="relative h-80 overflow-hidden bg-slate-100">
                  <img
                    src={newsItem.image}
                    alt={newsItem.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(2, 27, 20, 0.85) 0%, transparent 50%)",
                    }}
                  />
                  <span className="absolute top-4 left-4 bd-bg-red text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {newsItem.tag}
                  </span>
                  <span className="absolute bottom-4 right-4 bg-white text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 bd-text-red" />
                    {lang === "bn" ? "বড় করে দেখুন" : "Zoom"}
                  </span>
                </div>

                <div className="p-5 flex-1">
                  <p className="text-xs font-bold bd-text-green flex items-center gap-1.5 mb-1.5">
                    <Newspaper className="w-3.5 h-3.5 bd-text-red" />
                    <span>
                      {newsItem.source} • {newsItem.date}
                    </span>
                  </p>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {newsItem.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* LIGHTBOX FOR EVENT GALLERY */}
      {activePhoto && (
        <div
          onClick={() => setActivePhotoId(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-slate-900 shadow-2xl border border-white/15"
          >
            <button
              onClick={() => setActivePhotoId(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              style={
                !activePhoto.image
                  ? { background: activePhoto.gradient }
                  : undefined
              }
              className="apple-lightbox-media flex items-center justify-center relative bg-black"
            >
              {activePhoto.image ? (
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <Camera className="w-24 h-24 text-white/25" />
              )}

              <button
                onClick={() => navigateLightbox("prev")}
                aria-label="Previous Photo"
                className="absolute left-4 w-11 h-11 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => navigateLightbox("next")}
                aria-label="Next Photo"
                className="absolute right-4 w-11 h-11 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 bg-slate-950 text-white">
              <span className="text-xs font-bold bd-text-gold uppercase tracking-wider">
                {
                  t.gallery.categories[
                    activePhoto.cat as "tournaments" | "training" | "events"
                  ]
                }
              </span>
              <h3 className="text-xl font-extrabold mt-0.5">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX FOR NEWS / PRESS CLIPPINGS */}
      {activeNews && activeNews.image && (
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
                  {activeNews.source} • {activeNews.date}
                </p>
                <p className="text-sm font-extrabold line-clamp-1">
                  {activeNews.title}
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

            <div className="max-h-[80vh] overflow-y-auto bg-slate-100 p-4 flex justify-center relative">
              <img
                src={activeNews.image}
                alt={activeNews.title}
                className="w-full h-auto rounded-xl shadow"
              />

              {newsWithPhotos.length > 1 && (
                <>
                  <button
                    onClick={() => navigateNewsLightbox("prev")}
                    aria-label="Previous News Photo"
                    className="fixed left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => navigateNewsLightbox("next")}
                    aria-label="Next News Photo"
                    className="fixed right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}