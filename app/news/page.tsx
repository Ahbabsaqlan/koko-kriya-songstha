"use client";

import { Newspaper } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function NewsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <div className="mb-10">
        <span className="bd-text-red font-bold text-sm uppercase">{t.news.tag}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
          {t.news.title}
        </h1>
        <p className="text-slate-600 mt-2">{t.news.subtitle}</p>
      </div>

      <div className="space-y-5">
        {t.news.items.map((item) => (
          <article
            key={item.id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-center gap-3 text-xs mb-2">
              <span className="bd-bg-red-soft bd-text-red font-bold px-2.5 py-1 rounded-full">
                {item.tag}
              </span>
              <span className="text-slate-500">{item.date}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Newspaper className="w-5 h-5 bd-text-green shrink-0" />
              {item.title}
            </h2>
            <p className="text-slate-600 text-sm">{item.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}