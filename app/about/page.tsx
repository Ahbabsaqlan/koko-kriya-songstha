"use client";

import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="max-w-5xl mx-auto px-4 py-14 space-y-12">
      <div>
        <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
          {t.legacy.tag}
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-2">
          {t.legacy.title}
        </h1>
        <p className="text-slate-600 mt-3 text-lg">{t.legacy.subtitle}</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5 leading-relaxed text-slate-700">
        <p>{t.legacy.p1}</p>
        <p>{t.legacy.p2}</p>
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3">
          {t.legacy.highlights.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 bd-text-green shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bd-bg-green text-white p-8 rounded-2xl">
        <h2 className="text-2xl font-extrabold mb-2">
          {t.brand.songshad} & {t.brand.academy}
        </h2>
        <p className="text-slate-100 text-sm leading-relaxed">{t.footer.about}</p>
      </div>
    </div>
  );
}