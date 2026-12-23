"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <footer className="bd-bg-green-dark text-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-white font-extrabold text-xl mb-1">
            {t.brand.songshad}
          </h3>
          <p className="bd-text-gold font-bold text-sm mb-4">
            {t.brand.academy} • {t.brand.motto}
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            {t.footer.about}
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-base mb-4">
            {t.footer.linksTitle}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="bd-hover-text-gold transition">{t.nav.home}</Link></li>
            <li><Link href="/about" className="bd-hover-text-gold transition">{t.nav.about}</Link></li>
            <li><Link href="/events" className="bd-hover-text-gold transition">{t.nav.events}</Link></li>
            <li><Link href="/training" className="bd-hover-text-gold transition">{t.nav.training}</Link></li>
            <li><Link href="/gallery" className="bd-hover-text-gold transition">{t.nav.gallery}</Link></li>
            <li><Link href="/contact" className="bd-hover-text-gold transition">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-base mb-4">
            {t.footer.contactTitle}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 bd-text-gold shrink-0 mt-1" />
              <span>{t.contact.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 bd-text-gold shrink-0" />
              <span>01611620640, 01711336465</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 bd-text-gold shrink-0" />
              <a href="mailto:arkks2017@gmail.com" className="hover:text-white">
                arkks2017@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 bd-text-gold shrink-0" />
              <span>www.arkks.org</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-slate-300">
        {t.footer.rights}
      </div>

      <div className="h-2.5 w-full flex">
        <div className="w-1/2 bd-bg-green" />
        <div className="w-1/2 bd-bg-red" />
      </div>
    </footer>
  );
}