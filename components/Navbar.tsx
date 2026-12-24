"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, toggleLanguage } = useLanguage();
  const pathname = usePathname();
  const t = translations[lang];

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/events", label: t.nav.events },
    { href: "/training", label: t.nav.training },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/news", label: t.nav.news },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Info Strip */}
      <div className="bd-bg-green text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bd-bg-red inline-block border border-white/60" />
            <span>{t.brand.motto}</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="hidden sm:inline bd-text-gold font-semibold">
              {t.brand.est}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {/* <a
              href="tel:01611620640"
              className="flex items-center gap-1 bd-hover-text-gold transition"
            >
              <Phone className="w-3 h-3" />
              <span>01611620640</span>
            </a> */}
            <span className="hidden md:inline opacity-40">|</span>
            <a
              href="mailto:arkks2017@gmail.com"
              className="hidden md:inline bd-hover-text-gold transition"
            >
              arkks2017@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full border-2 bd-border-green bd-bg-green-soft flex items-center justify-center shadow-sm shrink-0">
            <span className="bd-text-green font-extrabold text-xs tracking-tighter">
              ARKKS
            </span>
          </div>
          <div>
            <p className="bd-text-green font-extrabold text-base md:text-lg leading-tight">
              {t.brand.songshad}
            </p>
            {/* <p className="bd-text-red font-bold text-xs tracking-wide uppercase">
              {t.brand.academy}
            </p> */}
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition py-1 ${
                  isActive
                    ? "bd-text-red border-b-2 bd-border-red"
                    : "text-slate-700 hover:text-emerald-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border bd-border-green text-xs font-bold bd-text-green bd-hover-bg-green transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === "bn" ? "English" : "বাংলা"}</span>
          </button>

          <Link
            href="/contact"
            className="bd-bg-red text-white text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition"
          >
            {t.nav.joinBtn}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded-full border bd-border-green text-xs font-bold bd-text-green"
          >
            {lang === "bn" ? "EN" : "বাং"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 bd-text-green"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-2 px-3 rounded-lg text-sm font-semibold ${
                pathname === link.href
                  ? "bd-bg-green-soft bd-text-green"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block text-center bd-bg-red text-white py-2.5 rounded-lg font-bold text-sm mt-3"
          >
            {t.nav.joinBtn}
          </Link>
        </div>
      )}

      {/* Bangladesh Green & Red Split Bar */}
      <div className="h-1 w-full flex">
        <div className="w-1/2 bd-bg-green" />
        <div className="w-1/2 bd-bg-red" />
      </div>
    </header>
  );
}