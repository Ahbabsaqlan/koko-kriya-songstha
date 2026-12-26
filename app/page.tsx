"use client";

import { useState, useRef, useEffect } from "react";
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
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  FileText,
  Clock,
  ZoomIn,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function HomePage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const pillarIcons = [Trophy, BookOpen, Users];
  const [galleryCat, setGalleryCat] = useState<"all" | "tournaments" | "training" | "events">("all");
  const [activePhotoId, setActivePhotoId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredGallery = t.gallery.items.filter((item) =>
    galleryCat === "all" ? true : item.cat === galleryCat
  );

  const activePhoto =
    activePhotoId !== null
      ? filteredGallery.find((item) => item.id === activePhotoId) ?? null
      : null;

  const scrollGallery = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -400 : 400,
      behavior: "smooth",
    });
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (activePhotoId === null || filteredGallery.length === 0) return;
    const currentIndex = filteredGallery.findIndex((p) => p.id === activePhotoId);
    const nextIndex =
      direction === "next"
        ? (currentIndex + 1) % filteredGallery.length
        : (currentIndex - 1 + filteredGallery.length) % filteredGallery.length;
    setActivePhotoId(filteredGallery[nextIndex].id);
  };

  // Chawan-Inspired Biography Theatre State (Desktop Scroll + Mobile Swipe/Auto)
  const [activeBioStep, setActiveBioStep] = useState(0);
  const [isBioPaused, setIsBioPaused] = useState(false);
  const [bioTilt, setBioTilt] = useState({ rx: 0, ry: 0 });
  const bioRunwayRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const totalBioSteps = t.legacy.chapters.length;
  const bioAngles = ["-2deg", "1.8deg", "-1.5deg", "1.6deg"];

  // Desktop Scroll Sync (>= 1024px)
  useEffect(() => {
    const handleScroll = () => {
      if (!bioRunwayRef.current || window.innerWidth < 1024) return;
      const rect = bioRunwayRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextStep = Math.min(
        totalBioSteps - 1,
        Math.floor(progress * totalBioSteps)
      );
      setActiveBioStep(nextStep);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [totalBioSteps]);

  // Mobile Auto-Cinema Mode (< 1024px) — Smoothly cycles slides on phones
  useEffect(() => {
    if (isBioPaused) return;
    const timer = setInterval(() => {
      if (window.innerWidth < 1024) {
        setActiveBioStep((prev) => (prev + 1) % totalBioSteps);
      }
    }, 5500);
    return () => clearInterval(timer);
  }, [isBioPaused, totalBioSteps]);

  const goToBioStep = (idx: number) => {
    setActiveBioStep(idx);
    if (bioRunwayRef.current && window.innerWidth >= 1024) {
      const rect = bioRunwayRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable > 0) {
        const targetY =
          window.scrollY +
          rect.top +
          scrollable * ((idx + 0.15) / totalBioSteps);
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  const handleBioTouchStart = (e: React.TouchEvent) => {
    setIsBioPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleBioTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (diff > 40) {
        setActiveBioStep((prev) => (prev + 1) % totalBioSteps);
      } else if (diff < -40) {
        setActiveBioStep((prev) => (prev - 1 + totalBioSteps) % totalBioSteps);
      }
    }
    touchStartX.current = null;
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setBioTilt({ rx: -y * 8, ry: x * 8 });
  };

  const activeChapter = t.legacy.chapters[activeBioStep];
  const activeSentences =
    activeChapter.text
      .match(/[^।.]+[।.]?/g)
      ?.map((s) => s.trim())
      .filter(Boolean) ?? [activeChapter.text];

  // Intelligent Workflow Executive Members (Appear & Disappear on Scroll)
  const [visibleMembers, setVisibleMembers] = useState<Record<number, boolean>>({
    0: true,
  });
  const [activeExecIndex, setActiveExecIndex] = useState(0);
  const execCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-exec-index"));
          if (Number.isNaN(idx)) return;

          setVisibleMembers((prev) => ({
            ...prev,
            [idx]: entry.isIntersecting,
          }));

          if (entry.isIntersecting) {
            setActiveExecIndex(idx);
          }
        });
      },
      {
        rootMargin: "-6% 0px -6% 0px",
        threshold: 0.12,
      }
    );

    execCardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [lang]);

  const scrollToMember = (idx: number) => {
    const el = execCardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const [showcaseTab, setShowcaseTab] = useState<"tournaments" | "training">(
    "tournaments"
  );
  const [showBffLetter, setShowBffLetter] = useState(false);

  // Team Players Gallery state (Auto-Sliding Right-to-Left Loop)
  const [activePlayerId, setActivePlayerId] = useState<number | null>(null);
  const [isPlayersPaused, setIsPlayersPaused] = useState(false);
  const playerScrollRef = useRef<HTMLDivElement>(null);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loopedPlayers = [...t.squad.players, ...t.squad.players];

  const activePlayer =
    activePlayerId !== null
      ? t.squad.players.find((p) => p.id === activePlayerId) ?? null
      : null;

  useEffect(() => {
    const el = playerScrollRef.current;
    if (!el || isPlayersPaused || activePlayerId !== null) return;

    let rafId: number;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 60; // Increase for faster slide, decrease for slower

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      carry += speedPxPerSec * dt;
      if (carry >= 1) {
        const step = Math.floor(carry);
        carry -= step;
        el.scrollLeft += step;

        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlayersPaused, activePlayerId, lang]);

  const scrollPlayers = (direction: "left" | "right") => {
    const el = playerScrollRef.current;
    if (!el) return;

    setIsPlayersPaused(true);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);

    const halfWidth = el.scrollWidth / 2;
    if (direction === "left" && el.scrollLeft < 50 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    }

    el.scrollBy({
      left: direction === "left" ? -380 : 380,
      behavior: "smooth",
    });

    pauseTimeoutRef.current = setTimeout(() => {
      setIsPlayersPaused(false);
    }, 900);
  };

  const navigatePlayerLightbox = (direction: "prev" | "next") => {
    if (activePlayerId === null || t.squad.players.length === 0) return;
    const currentIndex = t.squad.players.findIndex((p) => p.id === activePlayerId);
    const nextIndex =
      direction === "next"
        ? (currentIndex + 1) % t.squad.players.length
        : (currentIndex - 1 + t.squad.players.length) % t.squad.players.length;
    setActivePlayerId(t.squad.players[nextIndex].id);
  };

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

      {/* 2. CHAWAN-INSPIRED HIGH-ANIMATION BIOGRAPHY THEATRE */}
      <section
        ref={bioRunwayRef}
        onMouseEnter={() => setIsBioPaused(true)}
        onMouseLeave={() => {
          setIsBioPaused(false);
          setBioTilt({ rx: 0, ry: 0 });
        }}
        className="chawan-bio-bg text-white bio-scroll-runway border-b border-emerald-950"
      >
        <div className="bio-sticky-viewport py-14 lg:py-10 w-full relative overflow-hidden">
          {/* Oversized Animated Background Number (01..04) */}
          <div
            key={`wm-${activeBioStep}`}
            className="chawan-watermark chawan-num-anim absolute right-4 md:right-12 top-10 md:top-16"
          >
            0{activeBioStep + 1}
          </div>

          <div className="max-w-7xl mx-auto px-4 w-full relative z-10">
            {/* Top Editorial Title + Chawan Numbered Rail */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-2 h-2 rounded-full bd-bg-red live-pulse-dot inline-block" />
                  <span className="bd-text-gold font-bold text-xs md:text-sm uppercase tracking-widest">
                    {t.legacy.tag} • 1969 – 2015
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {t.legacy.title}
                </h2>
              </div>

              {/* Chawan-Style Numbered Chapter Index (01..04) */}
              <div className="flex flex-wrap items-center gap-2">
                {t.legacy.chapters.map((ch, idx) => {
                  const isActive = activeBioStep === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => goToBioStep(idx)}
                      className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2.5 border ${
                        isActive
                          ? "bd-bg-red text-white border-transparent shadow-lg scale-105"
                          : "bg-white/5 text-white/70 border-white/15 hover:bg-white/15 hover:text-white"
                      }`}
                    >
                      {/* <span className="bd-text-gold font-extrabold">
                        0{idx + 1}
                      </span> */}
                      <span className="hidden sm:inline">{ch.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main 2-Column Stage: 3D Photo Stage (Left) + Masked Text Details (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* LEFT: 3D Interactive Photo Stage + 4 Thumbnail Dock */}
              <div className="lg:col-span-6 space-y-4">
                <div
                  onMouseMove={handleStageMouseMove}
                  onMouseLeave={() => setBioTilt({ rx: 0, ry: 0 })}
                  onTouchStart={handleBioTouchStart}
                  onTouchEnd={handleBioTouchEnd}
                  className="chawan-stage-wrap"
                >
                  <div className="chawan-stage">
                    {t.legacy.chapters.map((chapter, idx) => {
                      const diff = idx - activeBioStep;
                      const angle = bioAngles[idx % bioAngles.length];

                      let transformStyle = "";
                      let opacityVal = 0;
                      let filterVal = "blur(0px)";

                      if (diff === 0) {
                        transformStyle = `rotateX(${bioTilt.rx}deg) rotateY(${bioTilt.ry}deg) rotateZ(${angle}) translateY(0px) scale(1)`;
                        opacityVal = 1;
                      } else if (diff < 0) {
                        transformStyle =
                          "rotateY(14deg) rotateZ(-4deg) translateY(-50px) scale(0.9)";
                        opacityVal = 0;
                        filterVal = "blur(4px)";
                      } else {
                        transformStyle =
                          "rotateY(-14deg) rotateZ(4deg) translateY(50px) scale(0.9)";
                        opacityVal = 0;
                        filterVal = "blur(4px)";
                      }

                      return (
                        <div
                          key={idx}
                          style={{
                            transform: transformStyle,
                            opacity: opacityVal,
                            filter: filterVal,
                            zIndex: diff === 0 ? 20 : 10,
                            pointerEvents: diff === 0 ? "auto" : "none",
                            background: "#032219",
                          }}
                          className="chawan-photo-card shadow-2xl border-2 border-white/20"
                        >
                          <img
                            key={diff === 0 ? `active-${activeBioStep}` : idx}
                            src={chapter.image}
                            alt={chapter.photoCaption}
                            className={`w-full h-full object-cover object-top ${
                              diff === 0 ? "chawan-ken-burns" : ""
                            }`}
                          />

                          {/* Bottom Cinema Scrim */}
                          <div
                            className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white"
                            style={{
                              background:
                                "linear-gradient(to top, rgba(2, 21, 15, 0.95) 0%, rgba(2, 21, 15, 0.45) 65%, transparent 100%)",
                            }}
                          >
                            <p className="text-[11px] sm:text-xs font-bold bd-text-gold uppercase tracking-wider mb-0.5">
                              {chapter.year}
                            </p>
                            <p className="text-sm sm:text-lg font-extrabold leading-snug">
                              {chapter.photoCaption}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4 Real Photo Thumbnails Dock (Tap/Click any photo) */}
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3 pt-1">
                  {t.legacy.chapters.map((ch, idx) => {
                    const isActive = activeBioStep === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => goToBioStep(idx)}
                        className={`relative h-14 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          isActive
                            ? "border-amber-400 scale-105 shadow-lg"
                            : "border-white/15 opacity-50 hover:opacity-90"
                        }`}
                      >
                        <img
                          src={ch.image}
                          alt={ch.shortTitle}
                          className="w-full h-full object-cover object-top"
                        />
                        <span className="absolute bottom-1 left-1.5 text-[10px] font-extrabold text-white drop-shadow">
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: Masked Kinetic Editorial Details Panel */}
              <div className="lg:col-span-6">
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden">
                  {/* Top Progress Track */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-white/10">
                    <div
                      className="h-full bd-bg-red transition-all duration-500"
                      style={{
                        width: `${((activeBioStep + 1) / totalBioSteps) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Masked Staggered Text Content */}
                  <div key={`${lang}-${activeBioStep}`} className="space-y-4 sm:space-y-5">
                    <div className="chawan-mask">
                      <div
                        className="chawan-rise flex items-center justify-between gap-2"
                        style={{ animationDelay: "0ms" }}
                      >
                        <span className="text-xs font-extrabold px-3 py-1 rounded-full bd-bg-red text-white uppercase tracking-wider">
                          {activeChapter.year}
                        </span>
                        {/* <span className="text-xs font-extrabold bd-text-gold tracking-widest">
                          0{activeBioStep + 1} / 0{totalBioSteps}
                        </span> */}
                      </div>
                    </div>

                    <div className="chawan-mask">
                      <h3
                        className="chawan-rise text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug"
                        style={{ animationDelay: "90ms" }}
                      >
                        {activeChapter.title}
                      </h3>
                    </div>

                    {/* Animated Sentences Rising Out of Masks */}
                    <div className="space-y-3">
                      {activeSentences.map((sentence, sIdx) => (
                        <div key={sIdx} className="chawan-mask">
                          <p
                            className="chawan-rise text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed flex items-start gap-2.5"
                            style={{ animationDelay: `${180 + sIdx * 120}ms` }}
                          >
                            <span className="w-2 h-2 rounded-full bd-bg-red shrink-0 mt-2" />
                            <span>{sentence}</span>
                          </p>
                        </div>
                      ))}
                    </div>

                    {t.legacy.highlights[activeBioStep] && (
                      <div className="chawan-mask pt-2">
                        <div
                          className="chawan-rise pt-3 border-t border-white/15 flex items-center gap-2 text-xs sm:text-sm font-semibold bd-text-gold"
                          style={{ animationDelay: "360ms" }}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{t.legacy.highlights[activeBioStep]}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Controls + Full Bio Link */}
                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-amber-300 transition"
                    >
                      {t.legacy.readMore} <ArrowRight className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          goToBioStep(
                            (activeBioStep - 1 + totalBioSteps) % totalBioSteps
                          )
                        }
                        aria-label="Previous Chapter"
                        className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          goToBioStep((activeBioStep + 1) % totalBioSteps)
                        }
                        aria-label="Next Chapter"
                        className="w-9 h-9 rounded-full bd-bg-red text-white flex items-center justify-center hover:scale-105 transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXECUTIVE MEMBERS INTRODUCTION (Intelligent Workflow Scroll Style) */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Sticky Header & Interactive Member Index */}
          <div className="lg:col-span-5 exec-sticky-sidebar">
            <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
              {t.executive.tag}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-2 leading-tight">
              {t.executive.title}
            </h2>
            <p className="text-slate-600 mt-3 text-base leading-relaxed">
              {t.executive.subtitle}
            </p>

            {/* Workflow Step List (Desktop) */}
            <div className="hidden lg:block mt-8 space-y-2.5">
              {t.executive.members.map((member, idx) => {
                const isActive = activeExecIndex === idx;
                return (
                  <button
                    key={member.id}
                    onClick={() => scrollToMember(idx)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? "bd-bg-green text-white shadow-md border-transparent"
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-xs font-extrabold px-2 py-0.5 rounded-md ${
                          isActive
                            ? "bd-bg-red text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-bold text-sm truncate">
                        {member.role}
                      </span>
                    </div>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isActive ? "bg-amber-400" : "bg-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Cards That Appear & Disappear on Scroll */}
          <div className="lg:col-span-7 space-y-7">
            {t.executive.members.map((member, idx) => {
              const isVisible = !!visibleMembers[idx];
              return (
                <div
                  key={member.id}
                  data-exec-index={idx}
                  ref={(el) => {
                    execCardRefs.current[idx] = el;
                  }}
                  className={`exec-workflow-card ${
                    isVisible ? "is-visible" : ""
                  } bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-md hover:shadow-xl flex flex-col sm:flex-row gap-5 sm:gap-6 items-center sm:items-stretch`}
                >
                  {/* Large Highlighted Portrait Box */}
                  <div className="exec-portrait-box relative rounded-2xl overflow-hidden bd-card-gradient">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-white p-5">
                        <div className="w-24 h-24 rounded-full border-4 border-amber-400/50 bg-white/10 flex flex-col items-center justify-center">
                          <UserCheck className="w-10 h-10 bd-text-gold mb-1" />
                          <span className="text-[10px] font-extrabold tracking-widest uppercase text-white/90">
                            {member.initials}
                          </span>
                        </div>
                        <span className="mt-3 text-[11px] text-center font-medium text-white/80 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                          {t.executive.photoTip}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Member Info Side (Clean, No Footer) */}
                  <div className="flex-1 flex flex-col justify-center py-2 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-3">
                      {/* <span className="text-xs font-extrabold bd-text-green bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        0{idx + 1}
                      </span> */}
                      <span className="bd-bg-red text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-sm">
                        {member.role}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold bd-text-green mb-2">
                      {member.name}
                    </h3>

                    <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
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

      {/* 4.5 APPLE-STYLE PHOTO GALLERY (Right Before Competitions & Events) */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header + Filter Pills + Scroll Arrows */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
                {t.gallery.tag}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold bd-text-green tracking-tight mt-2">
                {t.gallery.title}
              </h2>
              <p className="text-slate-600 mt-3 text-base">
                {t.gallery.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Segmented Filter Pills */}
              <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
                {(["all", "tournaments", "training", "events"] as const).map((key) => (
                  <button
                    key={key}
                    onClick={() => setGalleryCat(key)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                      galleryCat === key
                        ? "bd-bg-green text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.gallery.categories[key]}
                  </button>
                ))}
              </div>

              {/* Circular Navigation Arrows */}
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => scrollGallery("left")}
                  aria-label="Scroll Left"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:scale-105 transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollGallery("right")}
                  aria-label="Scroll Right"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:scale-105 transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Snap Carousel (3 cards visible side-by-side) */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-4"
          >
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setActivePhotoId(item.id)}
                style={!item.image ? { background: item.gradient } : undefined}
                className="apple-gallery-card group relative rounded-3xl overflow-hidden snap-start cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
              >
                {/* Real Photo or Stylized Placeholder */}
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

                {/* Top Category Glass Pill */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-black/35 backdrop-blur-md border border-white/25">
                    {t.gallery.categories[item.cat as "tournaments" | "training" | "events"]}
                  </span>
                </div>

                {/* Apple "+" Expand Button (Pinned Cleanly at Bottom-Right) */}
                <span className="absolute bottom-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-slate-900 shadow-md flex items-center justify-center group-hover:scale-110 transition">
                  <Plus className="w-4 h-4" />
                </span>

                {/* Bottom Title & Caption */}
                <div className="absolute bottom-4 left-4 right-16">
                  <h3 className="text-lg font-extrabold text-white leading-snug mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Link
              href="/gallery"
              className="text-sm font-bold bd-text-green bd-hover-text-red inline-flex items-center gap-1.5 transition"
            >
              {t.gallery.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Full-Screen Frosted Lightbox Modal */}
        {activePhoto && (
          <div
            onClick={() => setActivePhotoId(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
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
                style={!activePhoto.image ? { background: activePhoto.gradient } : undefined}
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
                  {t.gallery.categories[activePhoto.cat as "tournaments" | "training" | "events"]}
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
      </section>

      {/* 5. WOW TOURNAMENTS & TRAINING SHOWCASE (With BFF Women's League Spotlight) */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
              {t.events.tag}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold bd-text-green mt-1">
              {t.events.title}
            </h2>
            <p className="text-slate-600 mt-2 text-sm md:text-base max-w-2xl">
              {t.events.subtitle}
            </p>
          </div>

          <Link
            href={showcaseTab === "tournaments" ? "/events" : "/training"}
            className="text-sm font-bold bd-text-green bd-hover-text-red flex items-center gap-1 shrink-0"
          >
            {t.events.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* FEATURED NATIONAL SPOTLIGHT: BFF WOMEN'S FOOTBALL LEAGUE 2026-27 */}
        <div className="wow-spotlight-bg rounded-3xl p-6 sm:p-10 text-white shadow-2xl mb-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full">
                <span className="w-2.5 h-2.5 rounded-full bd-bg-red live-pulse-dot inline-block" />
                <span className="text-xs font-extrabold bd-text-gold tracking-wider uppercase">
                  {t.events.spotlight.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                {t.events.spotlight.title}
              </h3>

              <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
                {t.events.spotlight.subtitle}
              </p>

              <p className="text-xs font-semibold text-amber-300/90">
                {t.events.spotlight.refNo}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {t.events.spotlight.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/10 border border-white/15 rounded-xl p-3 text-xs font-semibold flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 bd-text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setShowBffLetter(true)}
                  className="bd-bg-red text-white font-bold text-sm px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer transition"
                >
                  <FileText className="w-4 h-4" />
                  {t.events.spotlight.viewLetterBtn}
                </button>
                <Link
                  href="/contact"
                  className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm px-5 py-3 rounded-xl transition flex items-center gap-2"
                >
                  {t.events.spotlight.registerBtn}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Visual: Team Photo + Floating Tilted Official BFF Letter Thumbnail */}
            <div className="lg:col-span-5 relative pb-6 pr-3">
              <div className="h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-2 border-white/20 bg-black/25 shadow-xl relative">
                {t.events.spotlight.teamImage ? (
                  <img
                    src={t.events.spotlight.teamImage}
                    alt={t.events.spotlight.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <Trophy className="w-16 h-16 bd-text-gold opacity-80 mb-3" />
                    <p className="font-extrabold text-lg">
                      {t.events.spotlight.title}
                    </p>
                    <p className="text-xs text-white/70 mt-1">
                      {lang === "bn"
                        ? "টিপ: public/images/wfl-team.jpg এ দলের ছবি যুক্ত করুন"
                        : "Tip: Add team photo at public/images/wfl-team.jpg"}
                    </p>
                  </div>
                )}
              </div>

              {/* Floating Official BFF Letter Preview Thumbnail */}
              <button
                onClick={() => setShowBffLetter(true)}
                title={t.events.spotlight.viewLetterBtn}
                className="wow-letter-thumb absolute bottom-0 right-0 w-28 sm:w-32 h-36 sm:h-40 rounded-xl bg-white p-1.5 shadow-2xl border-2 border-amber-400 overflow-hidden cursor-pointer group text-left"
              >
                <img
                  src={t.events.spotlight.letterImage}
                  alt="Official BFF Letter"
                  className="w-full h-full object-cover object-top rounded-lg"
                />
                <span className="absolute inset-x-1.5 bottom-1.5 bg-black/75 text-white text-[10px] font-bold py-1 px-2 rounded-md flex items-center justify-center gap-1">
                  <ZoomIn className="w-3 h-3 bd-text-gold" />
                  BFF Letter
                </span>
              </button>
            </div>
          </div>
        </div>
        
        {/* TEAM PLAYERS PHOTO GALLERY (Big Clean Cards, Horizontal Slide) */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header + Scroll Arrows */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="bd-text-red font-bold text-sm uppercase tracking-wider">
                {t.squad.tag}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold bd-text-green tracking-tight mt-2">
                {t.squad.title}
              </h2>
              <p className="text-slate-600 mt-3 text-base">
                {t.squad.subtitle}
              </p>
            </div>

            {/* Left / Right Circular Navigation Arrows */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => scrollPlayers("left")}
                aria-label="Scroll Players Left"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:scale-105 transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollPlayers("right")}
                aria-label="Scroll Players Right"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:scale-105 transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Auto-Sliding Right-to-Left Carousel */}
          <div
            ref={playerScrollRef}
            onMouseEnter={() => setIsPlayersPaused(true)}
            onMouseLeave={() => setIsPlayersPaused(false)}
            onTouchStart={() => setIsPlayersPaused(true)}
            onTouchEnd={() => setIsPlayersPaused(false)}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4"
          >
            {loopedPlayers.map((player, idx) => (
              <div
                key={`${idx}-${player.id}`}
                onClick={() => setActivePlayerId(player.id)}
                style={!player.image ? { background: player.gradient } : undefined}
                className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 shrink-0 group relative rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-emerald-950"
              >
                {player.image ? (
                  <img
                    src={player.image}
                    alt={player.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white p-6">
                    <div className="w-24 h-24 rounded-full border-4 border-amber-400/50 bg-white/10 flex items-center justify-center mb-3">
                      <UserCheck className="w-10 h-10 bd-text-gold" />
                    </div>
                    <span className="text-xs font-medium text-white/75 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                      {t.squad.photoTip}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Clean Full-Screen Lightbox (Click any card to view full size) */}
        {activePlayer && (
          <div
            onClick={() => setActivePlayerId(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/15"
            >
              <button
                onClick={() => setActivePlayerId(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div
                style={
                  !activePlayer.image
                    ? { background: activePlayer.gradient }
                    : undefined
                }
                className="apple-lightbox-media flex items-center justify-center relative bg-black"
              >
                {activePlayer.image ? (
                  <img
                    src={activePlayer.image}
                    alt={activePlayer.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <UserCheck className="w-24 h-24 text-white/25" />
                )}

                <button
                  onClick={() => navigatePlayerLightbox("prev")}
                  aria-label="Previous Player"
                  className="absolute left-4 w-11 h-11 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => navigatePlayerLightbox("next")}
                  aria-label="Next Player"
                  className="absolute right-4 w-11 h-11 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
        
        {/* Interactive Tab Switcher: Tournaments vs Academy Training */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white p-1.5 rounded-full border border-slate-200 shadow-sm gap-1">
            <button
              onClick={() => setShowcaseTab("tournaments")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
                showcaseTab === "tournaments"
                  ? "bd-bg-green text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Trophy className="w-4 h-4" />
              {t.events.tabTournaments}
            </button>
            <button
              onClick={() => setShowcaseTab("training")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${
                showcaseTab === "training"
                  ? "bd-bg-green text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Award className="w-4 h-4" />
              {t.events.tabTraining}
            </button>
          </div>
        </div>

        {/* Tab 1: Tournaments Grid (With Real Photo Support) */}
        {showcaseTab === "tournaments" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.events.items.map((event) => (
              <div
                key={event.id}
                className="group bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300"
              >
                <div
                  style={!event.image ? { background: event.gradient } : undefined}
                  className="h-52 relative overflow-hidden"
                >
                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Camera className="w-14 h-14 text-white/20" />
                    </div>
                  )}

                  <div
                    className="absolute inset-0 p-5 flex flex-col justify-between text-white"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(2, 27, 20, 0.85) 0%, rgba(0, 0, 0, 0.15) 100%)",
                    }}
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

                    <div className="flex items-center justify-between text-xs text-white/90">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <Camera className="w-4 h-4 bd-text-gold" />
                        {t.events.photoLabel}
                      </span>
                      <span className="font-bold bd-text-gold">
                        {event.format}
                      </span>
                    </div>
                  </div>
                </div>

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
                        <MapPin className="w-4 h-4 bd-text-green" />{" "}
                        {event.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 bd-text-green font-bold">
                      <Award className="w-4 h-4 bd-text-red" />{" "}
                      {event.highlight}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Tab 2: Academy & Training Programs (With Real Photo Support) */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.training.programs.map((prog, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300"
              >
                <div
                  style={!prog.image ? { background: prog.gradient } : undefined}
                  className="h-48 relative overflow-hidden"
                >
                  {prog.image ? (
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Award className="w-14 h-14 text-white/25" />
                    </div>
                  )}

                  <div className="absolute top-4 left-4">
                    <span className="bd-bg-red text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      {prog.badge}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold bd-text-green mb-2">
                      {prog.title}
                    </h3>
                    <p className="text-xs font-bold bd-text-red flex items-center gap-1.5 mb-3">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{prog.schedule}</span>
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {prog.desc}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-bold bd-text-green bd-hover-text-red transition"
                  >
                    {t.training.enrollBtn} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Official BFF Letter Full-Screen Lightbox Modal */}
        {showBffLetter && (
          <div
            onClick={() => setShowBffLetter(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="bd-bg-green text-white px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold bd-text-gold uppercase">
                    Bangladesh Football Federation (BFF)
                  </p>
                  <p className="text-sm font-extrabold">
                    {t.events.spotlight.title}
                  </p>
                </div>
                <button
                  onClick={() => setShowBffLetter(false)}
                  aria-label="Close Letter"
                  className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white hover:text-slate-900 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[75vh] overflow-y-auto bg-slate-100 p-4 flex justify-center">
                <img
                  src={t.events.spotlight.letterImage}
                  alt={t.events.spotlight.letterCaption}
                  className="w-full h-auto rounded-xl shadow"
                />
              </div>

              <div className="px-6 py-3 bg-white border-t border-slate-200 text-xs text-slate-600 font-medium text-center">
                {t.events.spotlight.letterCaption}
              </div>
            </div>
          </div>
        )}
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