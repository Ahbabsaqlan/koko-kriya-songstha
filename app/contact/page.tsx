"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Globe, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="mb-10">
        <span className="bd-text-red font-bold text-sm uppercase">{t.contact.tag}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
          {t.contact.title}
        </h1>
        <p className="text-slate-600 mt-2">{t.contact.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bd-bg-green text-white p-8 rounded-2xl space-y-6 shadow-md">
          <h2 className="text-xl font-extrabold">{t.contact.officeTitle}</h2>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 bd-text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">{t.contact.addressLabel}</p>
                <p>{t.contact.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 bd-text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">{t.contact.phoneLabel}</p>
                <p>01611620640, 01711336465</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 bd-text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">{t.contact.emailLabel}</p>
                <p>arkks2017@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 bd-text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">{t.contact.websiteLabel}</p>
                <p>www.arkks.org</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-extrabold bd-text-green mb-6">
            {t.contact.formTitle}
          </h2>

          {submitted ? (
            <div className="bd-bg-green-soft border bd-border-green bd-text-green p-6 rounded-xl flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <p className="font-medium text-sm">{t.contact.success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.contact.name}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder={t.contact.phone}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none"
                />
              </div>

              <input
                type="email"
                placeholder={t.contact.email}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none"
              />

              <select className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none">
                <option value="">{t.contact.interest}</option>
                {t.contact.interests.map((opt, idx) => (
                  <option key={idx} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>

              <textarea
                rows={4}
                required
                placeholder={t.contact.message}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none"
              />

              <button
                type="submit"
                className="bd-bg-red text-white font-bold px-6 py-3.5 rounded-xl transition cursor-pointer"
              >
                {t.contact.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}