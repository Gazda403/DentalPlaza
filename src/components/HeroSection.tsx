"use client";

import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
    >
      {/* ─── BACKGROUND IMAGE ─────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Pacijentkinja u Dental Plaza stomatološkoj ordinaciji"
          fill
          priority
          quality={95}
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Left-to-right gradient: strong dark left, transparent right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(4,8,16,0.92) 0%, rgba(4,8,16,0.80) 38%, rgba(4,8,16,0.35) 65%, rgba(4,8,16,0.05) 100%)",
          }}
        />

        {/* Subtle bottom vignette for polish */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(4,8,16,0.55) 0%, transparent 40%)",
          }}
        />
      </div>

      {/* ─── NAVBAR ───────────────────────────────────────────── */}
      <nav className="relative z-20 flex items-center justify-between px-8 md:px-14 lg:px-20 pt-8">
        {/* Logo */}
        <Logo className="animate-fade-in delay-100" />

        {/* Nav links – hidden on mobile */}
        <div className="hidden md:flex items-center gap-10 animate-fade-in delay-200">
          {["Usluge", "Tim", "Cenovnik", "Galerija", "Kontakt"].map((item) =>
            item === "Cenovnik" || item === "Galerija" ? (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-white/70 hover:text-white text-sm font-medium tracking-widest uppercase transition-colors duration-300"
              >
                {item}
              </Link>
            ) : (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white/70 hover:text-white text-sm font-medium tracking-widest uppercase transition-colors duration-300"
              >
                {item}
              </a>
            )
          )}
        </div>

        {/* Nav CTA */}
        <a
          href="tel:0800123456"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-sm font-medium tracking-wide hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300 animate-fade-in delay-300"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          Pozovite nas
        </a>
      </nav>

      {/* ─── MAIN CONTENT ─────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full px-8 md:px-14 lg:px-20 py-16 md:py-0">
          <div className="max-w-[780px]">

            {/* Kicker / Badge */}
            <div className="animate-fade-in-up delay-200 mb-6 inline-flex items-center gap-3">
              <span
                className="inline-block w-8 h-px"
                style={{ background: "#c9a84c" }}
              />
              <span
                className="text-xs font-semibold tracking-[0.22em] uppercase"
                style={{ color: "#c9a84c" }}
              >
                Centar za savremenu i estetsku stomatologiju
              </span>
            </div>

            {/* Main H1 Headline */}
            <h1
              className="animate-fade-in-up delay-300 text-white font-black uppercase leading-none tracking-tight mb-6"
              style={{
                fontSize: "clamp(3.8rem, 10vw, 8.5rem)",
                lineHeight: "0.93",
                letterSpacing: "-0.02em",
              }}
            >
              <span className="block">Ne stidi</span>
              <span className="block" style={{ color: "#c9a84c" }}>
                se.
              </span>
              <span className="block">Pokaži</span>
              <span className="block">zube.</span>
            </h1>

            {/* Divider line */}
            <div
              className="animate-fade-in-up delay-400 mb-7 h-px w-24"
              style={{ background: "rgba(255,255,255,0.2)" }}
            />

            {/* Sub-headline */}
            <p
              className="animate-fade-in-up delay-500 text-white/75 font-light leading-relaxed mb-10 max-w-[520px]"
              style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.15rem)" }}
            >
              Poverenje garantuje naš tim od{" "}
              <span className="text-white font-semibold">
                17 stalno zaposlenih stomatologa
              </span>
              . Iskoristite mesec oralnog zdravlja:{" "}
              <span style={{ color: "#c9a84c" }} className="font-semibold">
                Premium italijanski implant + suprastruktura za samo 390€
              </span>
              .
            </p>

            {/* CTA Block */}
            <div className="animate-fade-in-up delay-600 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {/* Primary CTA Button */}
              <a
                id="cta-zakazi"
                href="#kontakt"
                className="btn-glow group relative inline-flex items-center gap-3 rounded-full px-8 py-4 font-bold text-sm tracking-widest uppercase text-black overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ background: "#c9a84c" }}
              >
                <span className="relative z-10">Zakažite Pregled</span>
                <svg
                  className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
                {/* Shimmer overlay */}
                <span
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.2s linear infinite",
                  }}
                />
              </a>

              {/* Location & Hours */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-white/60 text-xs font-medium tracking-wide">
                  <svg
                    className="w-3.5 h-3.5 flex-shrink-0"
                    style={{ color: "#c9a84c" }}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  Skenderbegova 3, Beograd
                </div>
                <div className="flex items-center gap-2 text-white/60 text-xs font-medium tracking-wide">
                  <svg
                    className="w-3.5 h-3.5 flex-shrink-0"
                    style={{ color: "#c9a84c" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Call centar: 08–21h
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="animate-fade-in-up delay-700 mt-14 flex flex-wrap items-center gap-6">
              {[
                { num: "17", label: "Stomatologa" },
                { num: "20+", label: "Godina iskustva" },
                { num: "50K+", label: "Zadovoljnih pacijenata" },
              ].map(({ num, label }) => (
                <div key={label} className="flex flex-col">
                  <span
                    className="text-2xl font-black leading-none"
                    style={{ color: "#c9a84c" }}
                  >
                    {num}
                  </span>
                  <span className="text-white/50 text-xs font-medium tracking-widest uppercase mt-0.5">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── SCROLL INDICATOR ─────────────────────────────────── */}
      <div className="relative z-10 flex justify-start px-8 md:px-14 lg:px-20 pb-10 animate-fade-in delay-800">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center mb-3">
            Scroll
          </span>
          <div
            className="w-px h-12 opacity-30"
            style={{
              background:
                "linear-gradient(to bottom, #c9a84c, transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
