"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  Mic,
  TrendingUp,
  Users,
} from "lucide-react";

const PILLARS = [
  {
    id: "btcm",
    index: "01",
    label: "Retail & Fuel Network",
    title: "BrakeTime Corner Market (BTCM)",
    location: "Houston, Texas · 15+ U.S. States",
    summary:
      "Joined the family business alongside his older brother Omair Bashir in 2014 when it comprised a small handful of neighborhood locations. Through disciplined acquisitions, site operations, and supplier partnerships with Shell, ExxonMobil, Valero, and BP, BTCM expanded into a multi-state network exceeding 300 convenience stores and travel plazas.",
    metrics: [
      { k: "Store Footprint", v: "300+ Locations" },
      { k: "Geographic Reach", v: "15+ U.S. States" },
      { k: "Fuel Partners", v: "Shell · ExxonMobil · Valero · BP" },
    ],
    link: { label: "Visit btcmstores.com", href: "https://btcmstores.com" },
  },
  {
    id: "karachi",
    index: "02",
    label: "Karachi Operations Hub",
    title: "Cross-Border Infrastructure in Pakistan",
    location: "Karachi, Pakistan",
    summary:
      "Rather than outsourcing operational support elsewhere, BTCM established a full-scale back-office and management center in Karachi employing over 500 local professionals. The hub integrates accounting, store analytics, procurement, and operations directly with U.S. retail sites—creating steady, high-skill careers at home in Pakistan.",
    metrics: [
      { k: "Local Workforce", v: "500+ Professionals" },
      { k: "Core Function", v: "Finance, Ops & Store Support" },
      { k: "Primary Corridor", v: "Houston ↔ Karachi" },
    ],
  },
  {
    id: "realestate",
    index: "03",
    label: "Real Estate & Hospitality",
    title: "Commercial Plazas, Land & Hotels",
    location: "United States & Pakistan",
    summary:
      "Operating fuel and convenience retail at scale naturally led to underlying real estate ownership. Alongside retail corridors, his commercial portfolio spans shopping centers, travel stops, hospitality properties, and office buildings—pairing steady cash-flowing operations with long-term hard assets.",
    metrics: [
      { k: "Asset Classes", v: "Retail Plazas · Hotels · Offices" },
      { k: "Operating Principle", v: "Cash Flow + Underlying Land" },
      { k: "Markets", v: "U.S. Sunbelt & Pakistan" },
    ],
  },
  {
    id: "investing",
    index: "04",
    label: "Shark Tank & Founder Backing",
    title: "Shark Tank Pakistan & Early-Stage Investing",
    location: "Pakistan Startup Ecosystem",
    summary:
      "Featured on the inaugural season of Shark Tank Pakistan (Green Entertainment & myco), earning recognition as one of the show's most active dealmakers. Across televised pitches and private founder reviews, his focus remains grounded in operational fundamentals: real margins, sound execution systems, and founders willing to build for the long run.",
    metrics: [
      { k: "Television Panel", v: "Shark Tank Pakistan (Season 1)" },
      { k: "Focus Sectors", v: "Retail · Exports · AI · Tech Ops" },
      { k: "Approach", v: "Capital + Operational Playbook" },
    ],
  },
];

const TIMELINE = [
  {
    year: "1992",
    place: "Karachi, Pakistan",
    heading: "Early Roots",
    detail:
      "Born in Karachi, maintaining lifelong personal and professional ties to the city's business and academic community.",
  },
  {
    year: "1999",
    place: "Houston, Texas",
    heading: "Relocation to the United States",
    detail:
      "Moved with his family to Houston at age seven, later completing his undergraduate studies in Business Management.",
  },
  {
    year: "2014",
    place: "Houston, Texas",
    heading: "Stepping Into Operations",
    detail:
      "Joined brother Omair Bashir in the family convenience and fuel business when it operated a small number of neighborhood stores.",
  },
  {
    year: "2015–2024",
    place: "15+ U.S. States & Karachi",
    heading: "Multi-State Scale & Pakistan Back-Office",
    detail:
      "Scaled BrakeTime Corner Market beyond 300 convenience stores and travel plazas while building a 500+ person Karachi operations center.",
  },
  {
    year: "2024–Present",
    place: "National & International",
    heading: "Shark Tank Pakistan & Youth Mentorship",
    detail:
      "Joined the founding investor panel of Shark Tank Pakistan and began speaking across IBA-CED, IoBM, and national media to back young Pakistani operators.",
  },
];

const APPEARANCES = [
  {
    type: "Television",
    venue: "Shark Tank Pakistan — Season 1",
    outlet: "Green Entertainment & myco",
    note: "Founding investor panelist championing Pakistani retail, export commodities, and disciplined unit economics.",
  },
  {
    type: "University Talk",
    venue: "Institute of Business Administration (IBA-CED)",
    outlet: "Karachi",
    note: "Addressed student founders on building real operating systems and avoiding shortcut mentality in their twenties.",
  },
  {
    type: "University Talk",
    venue: "Institute of Business Management (IoBM)",
    outlet: "Karachi",
    note: "Shared the Houston-to-Karachi operating model and why creating corporate infrastructure locally helps retain Pakistani talent.",
  },
  {
    type: "Long-Form Media",
    venue: "The Pakistan Experience & ARY Podcast",
    outlet: "National Digital Media",
    note: "Candid conversations covering immigrant grit, commercial real estate lessons, family business scale, and investing in Pakistan.",
  },
];

export function UsmanProfileClient() {
  const [activePillar, setActivePillar] = useState(PILLARS[0].id);
  const [inquiryType, setInquiryType] = useState("Startup Pitch");
  const [senderName, setSenderName] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const currentPillar = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  const compiledEmailBody = `Assalam-o-Alaikum Usman Bashir Office,\n\nInquiry Category: ${inquiryType}\nName: ${senderName || "[Your Name]"}\nCompany / Institution: ${senderOrg || "[Company / University]"}\n\nSummary:\n${message || "[Brief overview, traction numbers, and specific request]"}\n\nBest regards,\n${senderName || "[Your Name]"}`;

  const mailtoHref = `mailto:info@btcmstores.com?subject=${encodeURIComponent(
    `[${inquiryType}] Executive Inquiry for Usman Bashir — ${senderName || "Introduction"}`
  )}&body=${encodeURIComponent(compiledEmailBody)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(compiledEmailBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in insecure contexts
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#12151a]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0e1116]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-[#b5935b]/60 font-serif text-base tracking-wide text-[#f4f1ea]">
              UB
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f4f1ea]">
                Usman Bashir
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#98a0ad]">
                Houston · Karachi
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[0.18em] text-[#c7ccd4] md:flex">
            <a href="#ventures" className="transition-colors hover:text-white">
              Ventures
            </a>
            <a href="#timeline" className="transition-colors hover:text-white">
              Chronicle
            </a>
            <a href="#speaking" className="transition-colors hover:text-white">
              Media &amp; Talks
            </a>
            <a
              href="#office"
              className="border border-[#b5935b]/70 px-4 py-2 text-[#f4f1ea] transition-colors hover:bg-[#b5935b] hover:text-[#0e1116]"
            >
              Executive Desk
            </a>
          </nav>
        </div>
      </header>

      {/* Dark Executive Hero */}
      <section id="top" className="border-b border-[#252a34] bg-[#0e1116] text-[#f4f1ea]">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#b5935b]">
                Chief Executive Officer · Operator · Investor
              </p>
              <h1 className="mt-5 font-serif text-5xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[72px]">
                Usman Bashir
              </h1>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#c6cbd3]">
                Co-Owner and CEO of{" "}
                <span className="font-medium text-white">BrakeTime Corner Market (BTCM)</span>,
                leading a 300+ location convenience and fuel retail network across the United States,
                a 500+ person operations hub in Karachi, and private investments across Pakistan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#ventures"
                  className="inline-flex items-center gap-2 bg-[#f4f1ea] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0e1116] transition-opacity hover:opacity-90"
                >
                  Operating Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#office"
                  className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f4f1ea] transition-colors hover:border-[#b5935b] hover:text-[#b5935b]"
                >
                  Executive Inquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden border border-white/15 bg-[#171c24]">
                <img
                  src="/images/hero-architecture.jpg"
                  alt="Houston to Karachi commercial corridor at dusk"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-white/10 bg-[#12161d] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#98a0ad]">
                  <span>Houston HQ · Karachi Hub</span>
                  <span className="text-[#b5935b]">BTCM Group</span>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Fact Ledger */}
          <div className="mt-14 grid grid-cols-2 gap-px border border-white/12 bg-white/12 lg:grid-cols-4">
            {[
              { value: "300+", label: "U.S. Convenience & Fuel Sites" },
              { value: "15+", label: "U.S. States Covered" },
              { value: "500+", label: "Karachi Operations Team" },
              { value: "2014", label: "Scale Inflection at BTCM" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0e1116] px-5 py-6">
                <p className="font-serif text-3xl text-white sm:text-4xl">{stat.value}</p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#98a0ad]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Philosophy Strip */}
      <section className="border-b border-[#dcd6ca] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f6f3b]">
              Operating Thesis
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#12151a]">
              Systems Over Shortcuts.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm leading-relaxed text-[#464b54]">
              From expanding neighborhood fuel stations in Texas to building a 500-seat operational
              backbone in Karachi, Usman Bashir&apos;s operating record centers on repeatable
              infrastructure: owning underlying real estate, standardizing daily store execution,
              and backing young Pakistani founders who focus on unit economics rather than headlines.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Operating Portfolio */}
      <section id="ventures" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#dcd6ca] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f6f3b]">
              01 · Ventures &amp; Capital
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#12151a] sm:text-5xl">
              Four Pillars of Operations
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5c626d]">
            Select any business pillar below to review verified operational scope, geography, and
            partnerships.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Selector Column */}
          <div className="space-y-2 lg:col-span-4">
            {PILLARS.map((pillar) => {
              const active = pillar.id === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  className={`flex w-full items-center justify-between border px-5 py-4 text-left transition-colors ${
                    active
                      ? "border-[#0e1116] bg-[#0e1116] text-white"
                      : "border-[#dcd6ca] bg-white text-[#12151a] hover:border-[#0e1116]"
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                        active ? "text-[#b5935b]" : "text-[#7a808b]"
                      }`}
                    >
                      {pillar.index}
                    </span>
                    <p className="mt-0.5 text-sm font-medium">{pillar.label}</p>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 ${active ? "text-[#b5935b]" : "text-[#9ca3af]"}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Detail Card */}
          <div className="border border-[#dcd6ca] bg-white p-7 sm:p-10 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece7dc] pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8f6f3b]">
                  Pillar {currentPillar.index} · {currentPillar.location}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#12151a] sm:text-4xl">
                  {currentPillar.title}
                </h3>
              </div>
              <Building2 className="h-5 w-5 text-[#8f6f3b]" />
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[#3d424b]">
              {currentPillar.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#ece7dc] pt-6 sm:grid-cols-3">
              {currentPillar.metrics.map((m) => (
                <div key={m.k} className="bg-[#f8f6f1] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a808b]">
                    {m.k}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[#12151a]">{m.v}</p>
                </div>
              ))}
            </div>

            {currentPillar.link && (
              <div className="mt-7">
                <a
                  href={currentPillar.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0e1116] underline decoration-[#b5935b] underline-offset-8 hover:opacity-75"
                >
                  {currentPillar.link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Biographical Timeline */}
      <section id="timeline" className="border-y border-[#dcd6ca] bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f6f3b]">
            02 · Career Chronicle
          </p>
          <h2 className="mt-2 font-serif text-4xl text-[#12151a] sm:text-5xl">
            From Karachi to Multi-State U.S. Operations
          </h2>

          <div className="mt-12 divide-y divide-[#e5dfd3] border-y border-[#e5dfd3]">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-3">
                  <span className="font-serif text-2xl text-[#12151a]">{item.year}</span>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a808b]">
                    <MapPin className="h-3 w-3 text-[#8f6f3b]" />
                    {item.place}
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="text-sm font-semibold text-[#12151a]">{item.heading}</h3>
                </div>
                <div className="sm:col-span-5">
                  <p className="text-sm leading-relaxed text-[#4b515c]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media, University Talks & Mentorship */}
      <section id="speaking" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#dcd6ca] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f6f3b]">
              03 · Public Record
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#12151a] sm:text-5xl">
              Television, Universities &amp; Mentorship
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5c626d]">
            <Mic className="h-3.5 w-3.5 text-[#8f6f3b]" />
            <span>Selected Appearances</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {APPEARANCES.map((app) => (
            <article
              key={app.venue}
              className="flex flex-col justify-between border border-[#dcd6ca] bg-white p-6 transition-colors hover:border-[#0e1116]"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#8f6f3b]">
                  <span>{app.type}</span>
                  <span className="text-[#7a808b]">{app.outlet}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-[#12151a]">{app.venue}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#4b515c]">{app.note}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Core Mentorship Principles */}
        <div className="mt-8 grid grid-cols-1 gap-4 border border-[#dcd6ca] bg-[#0e1116] p-7 text-[#f4f1ea] sm:grid-cols-3 sm:p-9">
          {[
            {
              icon: TrendingUp,
              title: "Execution Over Hype",
              text: "Focus on clean financials, cash flow, and repeatable daily operations before raising external capital.",
            },
            {
              icon: Users,
              title: "Build Local Infrastructure",
              text: "Pair global commercial revenue with structured teams in Pakistan to create lasting local careers.",
            },
            {
              icon: Globe,
              title: "Long-Term Discipline",
              text: "Use the years between 20 and 25 to build domain depth, operational toughness, and reliable partnerships.",
            },
          ].map((item) => (
            <div key={item.title} className="space-y-2">
              <item.icon className="h-4 w-4 text-[#b5935b]" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#b7bec9]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Office Contact Desk */}
      <section id="office" className="border-t border-[#dcd6ca] bg-white py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f6f3b]">
              04 · Executive Office
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#12151a]">
              Direct Channels &amp; Founder Briefs
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4b515c]">
              For corporate partnerships, university speaking invitations, or structured founder
              introductions, route correspondence through the official BrakeTime Corner Market
              office or LinkedIn.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#ece7dc] pt-6 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase tracking-[0.14em] text-[#7a808b]">
                  Corporate Office
                </span>
                <a
                  href="mailto:info@btcmstores.com"
                  className="font-mono font-medium text-[#12151a] underline underline-offset-4"
                >
                  info@btcmstores.com
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase tracking-[0.14em] text-[#7a808b]">
                  Company Site
                </span>
                <a
                  href="https://btcmstores.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#12151a] underline underline-offset-4"
                >
                  btcmstores.com
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase tracking-[0.14em] text-[#7a808b]">
                  Locations
                </span>
                <span className="text-[#12151a]">Houston, TX · Karachi, PK</span>
              </div>
            </div>
          </div>

          <div className="border border-[#dcd6ca] bg-[#f8f6f1] p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a808b]">
              Prepare Structured Executive Email
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Startup Pitch", "University Speaking", "Media & Podcast", "Commercial Partnership"].map(
                (topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setInquiryType(topic)}
                    className={`border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                      inquiryType === topic
                        ? "border-[#0e1116] bg-[#0e1116] text-white"
                        : "border-[#d8d1c4] bg-white text-[#4b515c] hover:border-[#0e1116]"
                    }`}
                  >
                    {topic}
                  </button>
                )
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5c626d]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-[#d8d1c4] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#0e1116]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5c626d]">
                  Company / University
                </label>
                <input
                  type="text"
                  value={senderOrg}
                  onChange={(e) => setSenderOrg(e.target.value)}
                  placeholder="Organization"
                  className="w-full border border-[#d8d1c4] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#0e1116]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5c626d]">
                Concise Note (3–4 Lines)
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Summarize your venture, traction, or invitation clearly..."
                className="w-full border border-[#d8d1c4] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#0e1116]"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#0e1116] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" />
                Open in Email Client
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-2 border border-[#0e1116] bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e1116] hover:bg-[#f4f1ea]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#14532d]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy Brief"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#dcd6ca] bg-[#0e1116] py-10 text-[#98a0ad]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs sm:flex-row sm:items-center sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#f4f1ea]">
            Usman Bashir · Houston &amp; Karachi
          </p>
          <p className="text-[11px] text-[#848c99]">
            Independent Executive Profile Concept · Prepared for review by Awais Soomro
          </p>
        </div>
      </footer>
    </div>
  );
}
