"use client";

import Link from "next/link";
import { Clock, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function TrainingPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="max-w-3xl mb-12">
        <span className="bd-text-red font-bold text-sm uppercase">{t.training.tag}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
          {t.training.title}
        </h1>
        <p className="text-slate-600 mt-3">{t.training.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {t.training.programs.map((prog, i) => (
          <div key={i} className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
            <Award className="w-8 h-8 bd-text-red mb-4" />
            <h2 className="text-lg font-extrabold text-slate-900 mb-2">{prog.title}</h2>
            <p className="text-xs font-bold bd-text-green flex items-center gap-1.5 mb-3">
              <Clock className="w-4 h-4" /> {prog.schedule}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">{prog.desc}</p>
          </div>
        ))}
      </div>

      <div className="bd-bg-green text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">{t.brand.academy}</h3>
          <p className="text-sm text-slate-200 mt-1">{t.contact.address}</p>
        </div>
        <Link
          href="/contact"
          className="bd-bg-red text-white font-bold px-6 py-3 rounded-xl transition"
        >
          {t.training.enrollBtn}
        </Link>
      </div>
    </div>
  );
}