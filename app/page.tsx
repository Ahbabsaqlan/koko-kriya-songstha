"use client";

import Link from "next/link";
import {
  Trophy,
  BookOpen,
  Users,
  Calendar,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Award,
  Camera,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function HomePage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const pillarIcons = [Trophy, BookOpen, Users];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bd-hero-gradient text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/25 bd-text-gold font-bold text-xs md:text-sm px-4 py-1.5 rounded-full mb-6">
              <span className="w-2.5 h-2.5 rounded-full bd-bg-red inline-block" />
              {t.hero.badge}
            </span>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              {t.hero.title}
            </h1>

            <p className="text-base md:text-lg text-slate-100 leading-relaxed mb-8">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/events"
                className="bd-bg-red text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition flex items-center gap-2"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/training"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-6 py-3.5 rounded-xl transition"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 pt-8 border-t border-white/15">
            {t.hero.stats.map((stat, i) => (
              <div key={i}>
                <p className="text-2xl md:text-3xl font-extrabold bd-text-gold">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-slate-200 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BIOGRAPHY OF ARAFAT RAHMAN KOKO (Right after Hero) */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl bd-card-gradient p-8 flex flex-col justify-end text-white shadow-xl relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bd-bg-red border-4 border-amber-400/60 mb-auto ml-auto" />
              <p className="bd-text-gold font-bold text-sm">1969 – 2015</p>
              <h3 className="text-2xl font-extrabold mt-1">
                {lang === "bn" ? "আরাফাত রহমান কোকো" : "Arafat Rahman Koko"}
              </h3>
              <p className="text-xs text-slate-200 mt-2">
                {lang === "bn"
                  ? "টিপ: এখানে আরাফাত রহমান কোকোর একটি সম্মানজনক ছবি যুক্ত করুন"
                  : "Tip: Add a portrait photo in public/images/"}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
              {t.legacy.tag}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold bd-text-green mt-2 mb-4">
              {t.legacy.title}
            </h2>
            <p className="text-slate-700 font-medium mb-4">{t.legacy.p1}</p>
            <p className="text-slate-600 text-sm mb-6">{t.legacy.p2}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {t.legacy.highlights.map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 bd-text-green shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bd-text-green font-bold bd-hover-text-red transition"
            >
              {t.legacy.readMore} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. EXECUTIVE MEMBERS INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
            {t.executive.tag}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-2">
            {t.executive.title}
          </h2>
          <p className="text-slate-600 mt-3">{t.executive.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.executive.members.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center"
            >
              {/* Photo Slot: Replace with <img src="/images/member-1.jpg" ... /> when ready */}
              <div className="w-24 h-24 rounded-full bd-card-gradient border-4 border-emerald-100 flex flex-col items-center justify-center text-white shadow mb-4">
                <UserCheck className="w-7 h-7 bd-text-gold mb-0.5" />
                <span className="text-[10px] font-bold opacity-80">
                  {member.initials}
                </span>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bd-bg-red-soft bd-text-red mb-2">
                {member.role}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                {member.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CORE PILLARS: SPORTS • EDUCATION • YOUTH */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
              {t.pillarsSection.tag}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-2">
              {t.pillarsSection.title}
            </h2>
            <p className="text-slate-600 mt-3">{t.pillarsSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.pillarsSection.items.map((item, idx) => {
              const Icon = pillarIcons[idx];
              return (
                <div
                  key={idx}
                  className="bg-slate-50 p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-xl bd-bg-green text-white flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold bd-text-red uppercase tracking-wider">
                    {item.tag}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-1 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COMPETITIONS & EVENTS (With Photo Banners & Details) */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
              {t.events.tag}
            </span>
            <h2 className="text-3xl font-extrabold bd-text-green mt-1">
              {t.events.title}
            </h2>
            <p className="text-slate-600 mt-2 text-sm">{t.events.subtitle}</p>
          </div>
          <Link
            href="/events"
            className="text-sm font-bold bd-text-green bd-hover-text-red flex items-center gap-1 shrink-0"
          >
            {t.events.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.events.items.slice(0, 4).map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition"
            >
              {/* Event Photo Banner */}
              <div
                style={{ background: event.gradient }}
                className="h-44 p-5 flex flex-col justify-between text-white relative"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                    {event.category}
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bd-bg-red text-white">
                    {event.status === "upcoming"
                      ? t.events.upcoming
                      : t.events.completed}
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

              {/* Event Content & Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                    {event.description}
                  </p>
                </div>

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
      </section>

      {/* 6. CTA BANNER (Same as before) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bd-cta-gradient rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
              {t.brand.academy}
            </h2>
            <p className="text-white/90 text-sm md:text-base max-w-xl">
              {t.training.subtitle}
            </p>
          </div>
          <Link
            href="/contact"
            className="bg-white bd-text-green hover:bg-slate-100 font-extrabold px-6 py-3.5 rounded-xl shadow transition shrink-0"
          >
            {t.training.enrollBtn}
          </Link>
        </div>
      </section>
    </div>
  );
}