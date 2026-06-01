"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const CASES = [
  {
    id: 1,
    label: "Implantat",
    before: "/images/beforeandafter/before-1.png",
    after: "/images/beforeandafter/after-1.png",
  },
  {
    id: 2,
    label: "Estetska korekcija",
    before: "/images/beforeandafter/before-2.png",
    after: "/images/beforeandafter/after-2.png",
  },
  {
    id: 3,
    label: "Keramički veneeri",
    before: "/images/beforeandafter/before-3.png",
    after: "/images/beforeandafter/after-3.png",
  },
];

// ─────────────────────────────────────────────
// CARD
// ─────────────────────────────────────────────
function BeforeAfterCard({
  caseItem,
}: {
  caseItem: (typeof CASES)[0];
}) {
  const [touched, setTouched] = useState(false);

  const handleTouch = useCallback(() => {
    setTouched((prev) => !prev);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      // 'group' enables CSS group-hover targeting on children
      className={`group relative rounded-2xl overflow-hidden cursor-pointer select-none
        border border-white/8 shadow-2xl
        ${touched ? "is-touched" : ""}
      `}
      style={{ aspectRatio: "4/5" }}
      onClick={handleTouch}
      // Keyboard accessibility
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleTouch()}
      aria-label={`Pogledajte transformaciju: ${caseItem.label}`}
    >
      {/* ── Subtle inner border glow on hover ── */}
      <div
        className="absolute inset-0 rounded-2xl z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(201,168,76,0.35)",
        }}
      />

      {/* ── BEFORE image (default visible) ── */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out z-10
          ${touched ? "opacity-0" : "opacity-100"}
          group-hover:opacity-0`}
      >
        <Image
          src={caseItem.before}
          alt={`Pre tretmana – ${caseItem.label}`}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Dark vignette overlay for PRE */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(5,5,5,0.6) 0%, transparent 40%)",
          }}
        />
      </div>

      {/* ── AFTER image (revealed on hover / touch) ── */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out z-20
          ${touched ? "opacity-100" : "opacity-0"}
          group-hover:opacity-100`}
      >
        <Image
          src={caseItem.after}
          alt={`Posle tretmana – ${caseItem.label}`}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Warm gold vignette overlay for POSLE */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(201,168,76,0.25) 0%, transparent 45%)",
          }}
        />
      </div>

      {/* ── Label badge (case type) ── */}
      <div
        className="absolute top-4 left-4 z-40 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-white/60 border border-white/10"
        style={{ background: "rgba(5,5,5,0.6)", backdropFilter: "blur(8px)" }}
      >
        {caseItem.label}
      </div>

      {/* ── PRE / POSLE badge ── */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center rounded-full overflow-hidden shadow-xl"
        style={{ backdropFilter: "blur(12px)" }}
      >
        {/* PRE pill */}
        <div
          className={`pre-badge px-5 py-2 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-in-out ${
            touched ? "bg-white/10 text-white/30" : "bg-white/15 text-white"
          }`}
        >
          Pre
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/20" />

        {/* POSLE pill */}
        <div
          className={`posle-badge px-5 py-2 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-in-out ${
            touched
              ? "text-[#080c18]"
              : "bg-white/10 text-white/30"
          }`}
          style={{ background: touched ? "#c9a84c" : undefined }}
        >
          Posle
        </div>
      </div>

      {/* ── Hover instruction shown only on first card ── */}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// MAIN SECTION
// ─────────────────────────────────────────────
export default function BeforeAfterGallery() {
  return (
    <section
      id="transformacija"
      className="relative w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #06080f 0%, #080c18 50%, #050505 100%)",
        paddingTop: "96px",
        paddingBottom: "112px",
      }}
    >
      {/* Inject group-hover gold POSLE badge via global style scoped to this section */}
      <style>{`
        #transformacija .group:hover .posle-badge {
          background: #c9a84c !important;
          color: #080c18 !important;
        }
        #transformacija .group:hover .pre-badge {
          background: rgba(255,255,255,0.08) !important;
          color: rgba(255,255,255,0.3) !important;
        }
      `}</style>

      {/* Background texture dots */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(201,168,76,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Subtle radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 60%, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      />

      {/* ── Section Header ── */}
      <div className="relative z-10 text-center px-6 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.3em] uppercase mb-5"
          style={{ color: "#c9a84c" }}
        >
          <span className="inline-block w-8 h-px bg-[#c9a84c]" />
          Vaš novi osmeh
          <span className="inline-block w-8 h-px bg-[#c9a84c]" />
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-white font-black text-4xl md:text-6xl uppercase leading-tight tracking-tight"
        >
          Pogledajte
          <br />
          <span style={{ color: "#c9a84c" }}>transformaciju</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="text-white/40 text-sm mt-5 max-w-sm mx-auto leading-relaxed"
        >
          Pređite mišem preko slike da vidite rezultat.
          <br />
          <span className="text-white/25 text-xs">Na mobilnom: tapnite karticu.</span>
        </motion.p>
      </div>

      {/* ── Grid ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {CASES.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <BeforeAfterCard caseItem={caseItem} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── CTA Row ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 text-center mt-16"
      >
        <p className="text-white/30 text-xs tracking-widest uppercase mb-5">
          Stvarni rezultati naših pacijenata
        </p>
        <a
          href="#kontakt"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(201,168,76,0.35)]"
          style={{
            background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
            color: "#080c18",
          }}
        >
          Zakažite konsultaciju
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
        style={{ background: "linear-gradient(to top, #050505, transparent)" }}
      />
    </section>
  );
}
