"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Flame,
  Gauge,
  Globe,
  Mail,
  Play,
  Radio,
  ShieldCheck,
  Terminal,
} from "lucide-react";

interface VideoItem {
  id: string;
  show: string;
  tag: string;
  title: string;
  takeaway: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: "uPlxDSTQrX0",
    show: "The Pakistan Experience · #TPE 418",
    tag: "Flagship Podcast",
    title: "How to Get Rich and Become a Shark — Usman Bashir",
    takeaway:
      "Inside the real climb from a handful of family gas stations in Houston to 300+ retail sites, money psychology, and why execution kills excuses.",
  },
  {
    id: "zYJgIro5218",
    show: "ARY Podcast",
    tag: "Unfiltered",
    title: "Shark Tank Deals, Real Numbers & Clearing the Air",
    takeaway:
      "Blunt breakdown of Shark Tank Pakistan deals, U.S. vs. Pakistan business mechanics, and what actually separates real operators from stage talk.",
  },
  {
    id: "RLLoCSNRYfk",
    show: "Startup Pakistan · Podcast #135",
    tag: "Deal Structure",
    title: "Royalty vs. Equity — Inside the Mind of a Shark",
    takeaway:
      "How a cash-flow operator structures deals, reads founder discipline under pressure, and evaluates risk in Pakistani startups.",
  },
  {
    id: "0AVT6kWiUAY",
    show: "IoBM Karachi Exclusive Talk",
    tag: "Ages 20–25",
    title: "Building Scalable Infrastructure & Keeping Talent in Pakistan",
    takeaway:
      "Direct talk to Pakistani students on locking vision between 20 and 25, building real operational backbones, and refusing shortcuts.",
  },
];

const CORRIDOR_NODES = [
  {
    id: "houston",
    code: "HQ · USA",
    city: "Houston, Texas",
    metric: "2014 → 300+ Sites",
    headline: "BrakeTime Corner Market Command HQ",
    detail:
      "Joined older brother Omair Bashir in 2014 when the family ran a handful of neighborhood gas stations. Turned acquisitions, vendor discipline, and store execution into a 300+ unit convenience and travel-plaza network partnered with Shell, ExxonMobil, Valero, and BP.",
    coords: { x: 24, y: 52 },
  },
  {
    id: "states",
    code: "GRID · 15+ STATES",
    city: "Multi-State Retail & Real Estate",
    metric: "Cash Flow + Hard Assets",
    headline: "Convenience Corridors, Travel Plazas & Hotels",
    detail:
      "Expanded beyond Texas across 15+ U.S. states by pairing high-volume retail foot traffic with underlying land, commercial plazas, hotels, and office buildings—building wealth that compounds even when headlines fade.",
    coords: { x: 41, y: 36 },
  },
  {
    id: "karachi",
    code: "BACKBONE · PK",
    city: "Karachi Operations Center",
    metric: "500+ Local Team",
    headline: "Pakistani Talent Running U.S. Scale Daily",
    detail:
      "Built a 500+ person operational backbone in Karachi managing accounting, store monitoring, analytics, and procurement for U.S. locations—proving Pakistani operators can run global infrastructure from home.",
    coords: { x: 79, y: 58 },
  },
  {
    id: "tank",
    code: "CAPITAL · PK",
    city: "Shark Tank Pakistan & Universities",
    metric: "Season 1 · IBA & IoBM",
    headline: "Backing Grit Over PowerPoint Decks",
    detail:
      "Stepped onto Season 1 of Shark Tank Pakistan as the high-conviction 'Shark Boss' and onto campuses at IBA-CED and IoBM to push 20-to-25-year-olds away from hype and straight into revenue, systems, and real ownership.",
    coords: { x: 74, y: 42 },
  },
];

const RULES = [
  {
    num: "01",
    title: "INFRASTRUCTURE IS NOT A SUGGESTION.",
    body: "Ideas are everywhere. Execution is rare. If your accounting, inventory, and team systems break at 5 stores, you never earn the right to run 300.",
  },
  {
    num: "02",
    title: "OWN THE 20-TO-25 WINDOW.",
    body: "Those five years aren't for looking rich—they are for laying the concrete. Pick one lane, take the punches, and build a base that holds real weight.",
  },
  {
    num: "03",
    title: "HARD WORK ALONE IS HALF THE GAME.",
    body: "Grinding 16 hours without unit-economics clarity burns you out. Pair raw hustle with ruthless financial math—know every rupee in, every rupee out.",
  },
  {
    num: "04",
    title: "BUILD GLOBAL REVENUE. ANCHOR IT AT HOME.",
    body: "Running 300+ U.S. retail sites with a 500-person Karachi hub isn't charity—it's proof that world-class Pakistani teams win when given real structure.",
  },
];

const TICKER_ITEMS = [
  "BTCM GROUP",
  "300+ U.S. CONVENIENCE & FUEL SITES",
  "15+ U.S. STATES",
  "500+ KARACHI OPERATIONS TEAM",
  "SHELL · EXXONMOBIL · VALERO · BP",
  "SHARK TANK PAKISTAN",
  "COMMERCIAL REAL ESTATE & HOSPITALITY",
  "HOUSTON ↔ KARACHI",
];

export function UsmanProfileClient() {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNode, setActiveNode] = useState(CORRIDOR_NODES[0]);

  // Interactive "Test Your Pitch Against The Shark's Filter"
  const [founderName, setFounderName] = useState("");
  const [ventureName, setVentureName] = useState("");
  const [monthlyRev, setMonthlyRev] = useState("10–50 Lac PKR");
  const [marginBand, setMarginBand] = useState("40%+ Gross Margin");
  const [structurePref, setStructurePref] = useState("Equity + Mentorship");
  const [oneLiner, setOneLiner] = useState("");
  const [copied, setCopied] = useState(false);

  const readinessScore = useMemo(() => {
    let score = 48;
    if (monthlyRev === "50 Lac+ PKR") score += 26;
    else if (monthlyRev === "10–50 Lac PKR") score += 18;
    else if (monthlyRev === "Under 10 Lac PKR") score += 10;
    if (marginBand === "40%+ Gross Margin") score += 18;
    else if (marginBand === "25–40% Gross Margin") score += 12;
    else score += 5;
    if (oneLiner.trim().length > 25) score += 8;
    return Math.min(99, score);
  }, [monthlyRev, marginBand, oneLiner]);

  const verdictText =
    readinessScore >= 85
      ? "TANK-READY: Real cash flow + healthy margin profile. Keep the deck under 5 slides and lead with net profit."
      : readinessScore >= 70
      ? "STRONG SIGNAL: Solid fundamentals—tighten operational bottlenecks and know your customer acquisition cost cold."
      : "BUILD FIRST: Lock repeatable monthly sales and store/delivery infrastructure before raising capital.";

  const pitchBody = `Assalam-o-Alaikum Usman Bashir Office,\n\nFounder: ${founderName || "[Your Name]"}\nVenture: ${ventureName || "[Company Name]"}\nMonthly Revenue: ${monthlyRev}\nMargin Profile: ${marginBand}\nPreferred Structure: ${structurePref}\n\nWhat We Execute:\n${oneLiner || "[3 crisp lines on product, unit economics, and why now]"}\n\nRegards,\n${founderName || "[Your Name]"}`;

  const mailtoHref = `mailto:info@btcmstores.com?subject=${encodeURIComponent(
    `[Founder Brief] ${ventureName || "Venture Introduction"} — ${monthlyRev}`
  )}&body=${encodeURIComponent(pitchBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pitchBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#050608] text-[#f4f4f6]">
      {/* Live Telemetry Top Strip */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0b0e13] py-2">
        <div className="animate-marquee flex items-center gap-8 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#a1a8b6]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#f59e0b]" />
            </span>
          ))}
        </div>
      </div>

      {/* Razor Minimal Floating Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050608]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center bg-[#f59e0b] font-display text-sm font-extrabold tracking-tight text-[#050608]">
              UB
            </span>
            <div className="leading-none">
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                Usman Bashir
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f59e0b]">
                CEO · BTCM Group
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa1ae] md:flex">
            <a href="#screening" className="transition-colors hover:text-white">
              Interviews
            </a>
            <a href="#corridor" className="transition-colors hover:text-white">
              The Machine
            </a>
            <a href="#code" className="transition-colors hover:text-white">
              The Code
            </a>
            <a
              href="#pitch"
              className="inline-flex items-center gap-2 bg-[#f59e0b] px-4 py-2 font-semibold text-[#050608] transition-transform hover:-translate-y-0.5"
            >
              Pitch Filter
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      </header>

      {/* FULL-BLEED KINETIC COMMAND HERO */}
      <section id="top" className="relative overflow-hidden border-b border-white/10">
        {/* Subtle Architectural Background Backdrop */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-architecture.jpg"
            alt=""
            className="h-full w-full object-cover opacity-22 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/75 via-[#050608]/85 to-[#050608]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f59e0b]">
              <span className="pulse-dot relative inline-block h-2 w-2 rounded-full bg-[#f59e0b]" />
              <span>Houston, TX ↔ Karachi, PK · Live Operating Record</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8d95a5]">
              Shark Tank Pakistan · Season 1
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] xl:text-[62px]">
                300+ STORES.
                <br />
                <span className="text-[#f59e0b]">ZERO</span> SHORTCUTS.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#b9c0cc] sm:text-lg">
                Born in Karachi. Forged in Houston. Co-Owner &amp; CEO of{" "}
                <strong className="font-semibold text-white">BrakeTime Corner Market (BTCM)</strong>
                —scaling neighborhood gas stations into a 15-state U.S. retail &amp; real-estate
                network powered by 500+ operators in Pakistan.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#screening"
                  onClick={() => setIsPlaying(true)}
                  className="inline-flex items-center gap-2.5 bg-[#f59e0b] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#050608] transition-all hover:bg-[#fbbf24]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Unfiltered Interviews
                </a>
                <a
                  href="#pitch"
                  className="inline-flex items-center gap-2.5 border border-white/25 bg-white/[0.04] px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-[#f59e0b] hover:text-[#f59e0b]"
                >
                  Test Your Pitch
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Real Live Featured Interview Card (REAL Usman Face!) */}
            <div className="lg:col-span-5">
              <div className="group overflow-hidden border border-white/15 bg-[#0d1016] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9aa1ae]">
                  <span className="inline-flex items-center gap-1.5 text-[#f59e0b]">
                    <Radio className="h-3 w-3" />
                    Featured · #TPE 418
                  </span>
                  <span>Watch Real Session</span>
                </div>
                <a
                  href="#screening"
                  onClick={() => {
                    setActiveVideo(VIDEOS[0]);
                    setIsPlaying(true);
                  }}
                  className="relative block aspect-video w-full overflow-hidden bg-black"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${VIDEOS[0].id}/hqdefault.jpg`}
                    alt="Usman Bashir on The Pakistan Experience #TPE 418"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#f59e0b] bg-[#050608]/85 text-[#f59e0b] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#f59e0b] group-hover:text-[#050608]">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">
                      The Pakistan Experience
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      &ldquo;How to Get Rich and Become a Shark&rdquo;
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Hard Numbers Telemetry Strip */}
          <div className="mt-14 grid grid-cols-2 gap-px border border-white/12 bg-white/12 lg:grid-cols-4">
            {[
              { num: "300+", sub: "U.S. Convenience & Travel Sites", tag: "BTCM RETAIL" },
              { num: "15+", sub: "U.S. States Operational", tag: "FOOTPRINT" },
              { num: "500+", sub: "Karachi Operations Team", tag: "PAKISTAN HUB" },
              { num: "2014", sub: "Year Scale Engine Began", tag: "INFLECTION" },
            ].map((m) => (
              <div key={m.tag} className="bg-[#080a0f] p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#f59e0b]">
                  {m.tag}
                </p>
                <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {m.num}
                </p>
                <p className="mt-1.5 text-xs text-[#9aa1ae]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL INTERVIEW SCREENING ROOM (4 VERIFIED LIVE YOUTUBE SESSIONS) */}
      <section id="screening" className="border-b border-white/10 bg-[#080a0f] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f59e0b]">
                01 / Direct From The Source
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Unfiltered Screening Room
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#9aa1ae]">
              No scripted PR fluff. Watch Usman break down real retail scaling, royalty vs. equity
              term sheets, and the 20-to-25 grind directly in his own voice.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Cinema Player */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden border border-white/15 bg-black">
                <div className="relative aspect-video w-full">
                  {isPlaying ? (
                    <iframe
                      key={activeVideo.id}
                      src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      className="group relative h-full w-full text-left"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${activeVideo.id}/hqdefault.jpg`}
                        alt={activeVideo.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f59e0b] bg-[#050608]/80 text-[#f59e0b] transition-all group-hover:scale-110 group-hover:bg-[#f59e0b] group-hover:text-[#050608]">
                          <Play className="ml-1 h-8 w-8 fill-current" />
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <span className="inline-block bg-[#f59e0b] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#050608]">
                          {activeVideo.tag}
                        </span>
                        <h3 className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
                          {activeVideo.title}
                        </h3>
                      </div>
                    </button>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-white/10 bg-[#0d1016] p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f59e0b]">
                      {activeVideo.show}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#b9c0cc]">
                      {activeVideo.takeaway}
                    </p>
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 border border-white/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white hover:border-[#f59e0b] hover:text-[#f59e0b]"
                  >
                    YouTube
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Playlist Column */}
            <div className="space-y-3 lg:col-span-4">
              {VIDEOS.map((vid, idx) => {
                const selected = vid.id === activeVideo.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setActiveVideo(vid);
                      setIsPlaying(true);
                    }}
                    className={`flex w-full gap-3.5 border p-3 text-left transition-all ${
                      selected
                        ? "border-[#f59e0b] bg-[#141820]"
                        : "border-white/10 bg-[#0d1016] hover:border-white/30"
                    }`}
                  >
                    <div className="relative h-16 w-26 shrink-0 overflow-hidden bg-black">
                      <img
                        src={`https://i.ytimg.com/vi/${vid.id}/mqdefault.jpg`}
                        alt={vid.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/80 px-1.5 py-0.5 font-mono text-[9px] text-[#f59e0b]">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#f59e0b]">
                        {vid.tag}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-white">
                        {vid.title}
                      </p>
                      <p className="mt-1 truncate font-mono text-[10px] text-[#8d95a5]">
                        {vid.show}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE HOUSTON ↔ KARACHI OPERATING MACHINE */}
      <section id="corridor" className="border-b border-white/10 bg-[#050608] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f59e0b]">
                02 / Cross-Border Infrastructure
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                The Houston ↔ Karachi Machine
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#9aa1ae]">
              Click any node in the operating network to inspect how U.S. retail scale connects
              directly to Pakistan&apos;s back-office backbone.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Custom SVG Tactical Network Visual */}
            <div className="relative overflow-hidden border border-white/12 bg-[#0a0d12] p-6 lg:col-span-7">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d95a5]">
                <span className="inline-flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-[#f59e0b]" />
                  Active Corridor Telemetry
                </span>
                <span className="text-[#f59e0b]">12,800 KM LINK</span>
              </div>

              <div className="relative mt-4 aspect-[16/10] w-full border border-white/8 bg-[#06080c]">
                {/* Architectural Coordinate Grid SVG */}
                <svg viewBox="0 0 100 62" className="h-full w-full">
                  <defs>
                    <linearGradient id="amberArc" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="50%" stopColor="#fde68a" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  {[12, 24, 36, 48].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="100"
                      y2={y}
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="0.25"
                    />
                  ))}
                  {[20, 40, 60, 80].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="62"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="0.25"
                    />
                  ))}
                  {/* Stylized Abstract Continents Contour */}
                  <path
                    d="M8,22 L28,18 L44,24 L40,42 L26,48 L14,42 Z"
                    fill="rgba(255,255,255,0.03)"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="0.3"
                  />
                  <path
                    d="M64,22 L88,24 L92,48 L76,56 L66,44 Z"
                    fill="rgba(255,255,255,0.03)"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="0.3"
                  />
                  {/* Great-Circle Corridor Arcs */}
                  <path
                    d="M 24 52 Q 52 10 79 58"
                    fill="none"
                    stroke="url(#amberArc)"
                    strokeWidth="0.55"
                    strokeDasharray="1.8 1.2"
                  />
                  <path
                    d="M 24 52 Q 33 40 41 36"
                    fill="none"
                    stroke="rgba(245,158,11,0.55)"
                    strokeWidth="0.4"
                  />
                  <path
                    d="M 79 58 Q 76 50 74 42"
                    fill="none"
                    stroke="rgba(245,158,11,0.55)"
                    strokeWidth="0.4"
                  />
                </svg>

                {/* Interactive Clickable Nodes */}
                {CORRIDOR_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(node)}
                      style={{ left: `${node.coords.x}%`, top: `${node.coords.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 text-left"
                    >
                      <span
                        className={`relative block h-3.5 w-3.5 rounded-full border-2 transition-transform ${
                          isSelected
                            ? "pulse-dot scale-125 border-white bg-[#f59e0b]"
                            : "border-[#f59e0b] bg-[#050608] group-hover:scale-125"
                        }`}
                      />
                      <span
                        className={`mt-1.5 block whitespace-nowrap border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                          isSelected
                            ? "border-[#f59e0b] bg-[#f59e0b] font-semibold text-[#050608]"
                            : "border-white/15 bg-[#050608]/90 text-[#d1d5db]"
                        }`}
                      >
                        {node.city}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CORRIDOR_NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNode(node)}
                    className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      node.id === activeNode.id
                        ? "border-[#f59e0b] bg-[#f59e0b] font-semibold text-[#050608]"
                        : "border-white/12 bg-white/[0.03] text-[#a1a8b6] hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {node.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Node Tactical Readout */}
            <div className="flex flex-col justify-between border border-white/12 bg-[#0d1016] p-7 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f59e0b]">
                    {activeNode.code}
                  </span>
                  <span className="font-mono text-xs font-semibold text-white">
                    {activeNode.metric}
                  </span>
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#8d95a5]">
                  {activeNode.city}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-white">
                  {activeNode.headline}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-[#b9c0cc]">{activeNode.detail}</p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <a
                  href="https://btcmstores.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f59e0b] hover:underline"
                >
                  Inspect BTCM Stores Network
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE SHARK'S CODE — BOLD OPERATOR MANIFESTO */}
      <section id="code" className="border-b border-white/10 bg-[#0b0e13] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f59e0b]">
            <Flame className="h-4 w-4" />
            <span>03 / Operating Code</span>
          </div>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            How The Shark Reads A Room
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {RULES.map((rule) => (
              <article
                key={rule.num}
                className="group border border-white/10 bg-[#06080c] p-7 transition-colors hover:border-[#f59e0b]/60 sm:p-9"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f59e0b]">
                  RULE {rule.num}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-snug text-white sm:text-[26px]">
                  {rule.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9aa1ae]">{rule.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE "PITCH THE SHARK" READINESS FILTER & DIRECT DESK */}
      <section id="pitch" className="bg-[#050608] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f59e0b]">
                <Terminal className="h-3.5 w-3.5" />
                <span>04 / Deal Filter &amp; Direct Office</span>
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
                Bring Numbers.
                <br />
                Not Excuses.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9aa1ae]">
                Run your startup fundamentals through Usman&apos;s deal-readiness filter before
                sending a concise executive brief to the BTCM office.
              </p>

              {/* Live Score Gauge Card */}
              <div className="mt-8 border border-[#f59e0b]/40 bg-[#0d1016] p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f59e0b]">
                    <Gauge className="h-4 w-4" />
                    Shark Readiness Index
                  </span>
                  <span className="font-display text-4xl font-extrabold text-white">
                    {readinessScore}
                    <span className="text-lg text-[#f59e0b]">/100</span>
                  </span>
                </div>
                <div className="mt-4 h-2 w-full bg-white/10">
                  <div
                    className="h-full bg-[#f59e0b] transition-all duration-300"
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#d1d5db]">{verdictText}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 font-mono text-xs text-[#9aa1ae]">
                <span>Direct Office Email</span>
                <a
                  href="mailto:info@btcmstores.com"
                  className="text-white underline decoration-[#f59e0b] underline-offset-4"
                >
                  info@btcmstores.com
                </a>
              </div>
            </div>

            <div className="border border-white/12 bg-[#0d1016] p-6 sm:p-9 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa1ae]">
                    Founder Name
                  </label>
                  <input
                    type="text"
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border border-white/15 bg-[#050608] px-3.5 py-3 text-sm text-white outline-none focus:border-[#f59e0b]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa1ae]">
                    Company / Brand
                  </label>
                  <input
                    type="text"
                    value={ventureName}
                    onChange={(e) => setVentureName(e.target.value)}
                    placeholder="Venture name"
                    className="w-full border border-white/15 bg-[#050608] px-3.5 py-3 text-sm text-white outline-none focus:border-[#f59e0b]"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa1ae]">
                    Monthly Revenue
                  </label>
                  <select
                    value={monthlyRev}
                    onChange={(e) => setMonthlyRev(e.target.value)}
                    className="w-full border border-white/15 bg-[#050608] px-3 py-3 text-xs text-white outline-none focus:border-[#f59e0b]"
                  >
                    <option>Pre-Revenue</option>
                    <option>Under 10 Lac PKR</option>
                    <option>10–50 Lac PKR</option>
                    <option>50 Lac+ PKR</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa1ae]">
                    Gross Margin
                  </label>
                  <select
                    value={marginBand}
                    onChange={(e) => setMarginBand(e.target.value)}
                    className="w-full border border-white/15 bg-[#050608] px-3 py-3 text-xs text-white outline-none focus:border-[#f59e0b]"
                  >
                    <option>Under 25% Gross Margin</option>
                    <option>25–40% Gross Margin</option>
                    <option>40%+ Gross Margin</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa1ae]">
                    Deal Structure
                  </label>
                  <select
                    value={structurePref}
                    onChange={(e) => setStructurePref(e.target.value)}
                    className="w-full border border-white/15 bg-[#050608] px-3 py-3 text-xs text-white outline-none focus:border-[#f59e0b]"
                  >
                    <option>Equity + Mentorship</option>
                    <option>Royalty / Revenue Share</option>
                    <option>Speaking / University</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa1ae]">
                  3-Line Execution Pitch (No Buzzwords)
                </label>
                <textarea
                  rows={3}
                  value={oneLiner}
                  onChange={(e) => setOneLiner(e.target.value)}
                  placeholder="What do you sell, what is your net profit per unit, and what infrastructure do you need to scale?"
                  className="w-full border border-white/15 bg-[#050608] px-3.5 py-3 text-sm text-white outline-none focus:border-[#f59e0b]"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#f59e0b] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#050608] transition-colors hover:bg-[#fbbf24]"
                >
                  <Mail className="h-4 w-4" />
                  Send Brief to Office
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white hover:border-[#f59e0b] hover:text-[#f59e0b]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#f59e0b]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? "Copied" : "Copy Brief"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050608] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 font-mono text-[11px] text-[#7c8494] sm:flex-row sm:items-center sm:px-8">
          <span className="inline-flex items-center gap-2 text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-[#f59e0b]" />
            USMAN BASHIR · HOUSTON &amp; KARACHI
          </span>
          <span>Bespoke Concept Site · Crafted by Awais Soomro</span>
        </div>
      </footer>
    </div>
  );
}
