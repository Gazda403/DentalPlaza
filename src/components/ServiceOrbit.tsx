"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const SERVICES = [
  {
    id: 0,
    title: "Konzervativna stomatologija",
    color: "#c9a84c",
    description:
      "Očuvanje prirodnih zuba uz pomoć modernih tehnika lečenja karijesa, endodoncije i restaurativnih procedura. Naši stomatolozi koriste najsavremenije materijale za dugotrajne i estetske rezultate.",
    imageQuery: "dental-filling",
  },
  {
    id: 1,
    title: "Oralna hirurgija i implantologija",
    color: "#7eb8f7",
    description:
      "Premium italijanski implanti koji trajno zamenjuju izgubljene zube. Uz minimalnu invazivnost i savremenu tehnologiju, obezbedite sebi savršen osmeh koji traje ceo život.",
    imageQuery: "dental-implant",
  },
  {
    id: 2,
    title: "Fiksna protetika",
    color: "#e8c97a",
    description:
      "Krunice, mostovi i veneeri od najkvalitetnijih keramičkih materijala. Ručno izrađeni u saradnji sa ekspertskim laboratorijama za prirodan i dugotrajan estetski izgled.",
    imageQuery: "dental-crown",
  },
  {
    id: 3,
    title: "Estetska stomatologija",
    color: "#f7a1c4",
    description:
      "Izbeljivanje zuba, kompozitni veneeri i osmeh koji menjate za uvek. Precizno projektovani estetski tretmani koji poštuju prirodnu strukturu vašeg lica i karaktera osmeha.",
    imageQuery: "teeth-whitening",
  },
  {
    id: 4,
    title: "Mobilna protetika",
    color: "#a1f7c8",
    description:
      "Savremene totalne i parcijalne proteze od biokompatibilnih materijala. Udobne, estetski prihvatljive i funkcionalne – povratite poverenje u svakodnevnom životu.",
    imageQuery: "dental-dentures",
  },
  {
    id: 5,
    title: "Dečja i preventivna stomatologija",
    color: "#ffa570",
    description:
      "Brigu o oralnom zdravlju počinjemo od najranijeg uzrasta. Opušteno, bezbolno i uz osmeh – vaša deca zavoleti posetu stomatologu uz naš tim koji razume decu.",
    imageQuery: "children-dentist",
  },
  {
    id: 6,
    title: "Dentalni rendgen",
    color: "#b0a1f7",
    description:
      "Digitalna ortopantomografija i 3D CBCT snimci za preciznu dijagnostiku. Najmanji mogući rentgenski zrak, maksimalna preciznost – temelj svakog uspešnog lečenja.",
    imageQuery: "dental-xray",
  },
];

// Unsplash photo IDs per service (curated, real photos)
const PHOTO_IDS: Record<string, string> = {
  "dental-filling": "photo-1606811971618-4486d14f3f99",
  "dental-implant": "photo-1588776814546-1ffbb172d936",
  "dental-crown": "photo-1559757175-5700dde675bc",
  "teeth-whitening": "photo-1606811971618-4486d14f3f99",
  "dental-dentures": "photo-1559757148-5c350d0d3c56",
  "children-dentist": "photo-1629909615184-74f495363b67",
  "dental-xray": "photo-1576091160399-112ba8d25d1d",
};

// ─────────────────────────────────────────────
// ORBITAL POSITION CALCULATOR
// ─────────────────────────────────────────────
function getOrbitPosition(
  index: number,
  total: number,
  rx: number,
  ry: number
) {
  // Offset so first item starts at top-left area, not top
  const angleOffset = -Math.PI / 2 - Math.PI / total;
  const angle = angleOffset + (index * 2 * Math.PI) / total;
  return {
    x: Math.cos(angle) * rx,
    y: Math.sin(angle) * ry,
    angle,
  };
}

// ─────────────────────────────────────────────
// ORBIT CARD
// ─────────────────────────────────────────────
function OrbitCard({
  service,
  isActive,
  onClick,
  position,
}: {
  service: (typeof SERVICES)[0];
  isActive: boolean;
  onClick: () => void;
  position: { x: number; y: number };
}) {
  return (
    <motion.div
      onClick={onClick}
      className="absolute cursor-pointer"
      style={{ left: "50%", top: "50%" }}
      animate={{
        x: position.x - 150,
        y: isActive
          ? position.y - 55
          : [
              position.y - 55 - 4,
              position.y - 55 + 4,
              position.y - 55 - 4,
            ],
        scale: isActive ? 1.12 : 1,
        zIndex: isActive ? 40 : 25,
      }}
      transition={{
        x: { type: "spring", stiffness: 200, damping: 28 },
        y: isActive
          ? { type: "spring", stiffness: 200, damping: 28 }
          : {
              duration: 3 + (service.id % 3) * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            },
        scale: { type: "spring", stiffness: 200, damping: 28 },
      }}
      whileHover={{ scale: isActive ? 1.12 : 1.06 }}
    >
      <div
        className="relative overflow-hidden rounded-2xl px-6 py-5 w-[300px] select-none"
        style={{
          background: isActive
            ? `linear-gradient(135deg, ${service.color}22 0%, ${service.color}11 100%)`
            : "rgba(255,255,255,0.05)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: isActive
            ? `1px solid ${service.color}60`
            : "1px solid rgba(255,255,255,0.12)",
          boxShadow: isActive
            ? `0 0 30px ${service.color}30, 0 4px 24px rgba(0,0,0,0.4)`
            : "0 4px 16px rgba(0,0,0,0.3)",
        }}
      >
        {/* Glow line at top */}
        {isActive && (
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
            }}
          />
        )}

        <div className="text-center w-full py-1">
          <span
            className="text-base font-bold leading-snug"
            style={{ color: isActive ? service.color : "rgba(255,255,255,0.9)" }}
          >
            {service.title}
          </span>
        </div>

        {/* Active dot indicator */}
        <motion.div
          className="absolute right-3.5 top-3.5 w-2 h-2 rounded-full"
          animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0 }}
          style={{ background: service.color }}
        />
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// EXPANDED PANEL
// ─────────────────────────────────────────────
function ExpandedPanel({
  service,
  onClose,
}: {
  service: (typeof SERVICES)[0];
  onClose: () => void;
}) {
  const photoId = PHOTO_IDS[service.imageQuery] || PHOTO_IDS["dental-filling"];
  const imgSrc = `https://images.unsplash.com/${photoId}?w=480&q=80&auto=format&fit=crop`;

  return (
    <motion.div
      key={service.id}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[680px] z-40"
    >
      <div
        className="rounded-3xl overflow-hidden"
        style={{
          background: "rgba(8,12,24,0.85)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: `1px solid ${service.color}30`,
          boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 60px ${service.color}18`,
        }}
      >
        {/* Top accent line */}
        <div
          className="h-0.5 w-full"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${service.color} 50%, transparent 100%)`,
          }}
        />

        <div className="flex flex-col sm:flex-row">
          {/* Image side */}
          <div className="relative sm:w-[220px] h-[160px] sm:h-auto flex-shrink-0">
            <Image
              src={imgSrc}
              alt={service.title}
              fill
              className="object-cover"
              unoptimized
            />
            {/* Overlay blend */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, transparent 60%, rgba(8,12,24,0.9) 100%)`,
              }}
            />
          </div>

          {/* Text side */}
          <div className="flex flex-col justify-center px-7 py-6 flex-1 gap-3">
            <div className="flex items-center">
              <h3
                className="font-bold text-lg leading-tight"
                style={{ color: service.color }}
              >
                {service.title}
              </h3>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              {service.description}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#kontakt"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:scale-105"
                style={{
                  background: service.color,
                  color: "#0a0c14",
                }}
              >
                Zakažite
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button
                onClick={onClose}
                className="text-white/40 hover:text-white/80 text-xs font-medium tracking-wider uppercase transition-colors"
              >
                ✕ Zatvori
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// ORBIT LINES (decorative SVG)
// ─────────────────────────────────────────────
function OrbitRings({ activeColor }: { activeColor: string | null }) {
  const baseGold = "#c9a84c";
  const currentColor = activeColor || baseGold;
  const isGlowActive = activeColor !== null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1340 900"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
          <motion.stop
            offset="0%"
            animate={{
              stopColor: currentColor,
              stopOpacity: isGlowActive ? 0.22 : 0.12,
            }}
            transition={{ duration: 0.5 }}
          />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Outer ring */}
      <motion.ellipse
        cx="670" cy="450" rx="520" ry="320"
        fill="none"
        animate={{
          stroke: isGlowActive ? currentColor : "rgba(255,255,255,0.03)",
          strokeWidth: isGlowActive ? 1.5 : 1,
          opacity: isGlowActive ? 0.5 : 1,
        }}
        transition={{ duration: 0.5 }}
        strokeDasharray="6 10"
      />
      {/* Middle ring */}
      <motion.ellipse
        cx="670" cy="450" rx="390" ry="240"
        fill="none"
        animate={{
          stroke: isGlowActive ? currentColor : "rgba(201,168,76,0.05)",
          strokeWidth: isGlowActive ? 1.5 : 1,
          opacity: isGlowActive ? 0.6 : 1,
        }}
        transition={{ duration: 0.5 }}
        strokeDasharray="3 8"
      />
      {/* Inner ring */}
      <motion.ellipse
        cx="670" cy="450" rx="260" ry="160"
        fill="none"
        animate={{
          stroke: isGlowActive ? currentColor : "rgba(255,255,255,0.05)",
          strokeWidth: isGlowActive ? 1.5 : 1,
          opacity: isGlowActive ? 0.7 : 1,
        }}
        transition={{ duration: 0.5 }}
      />
      {/* Subtle glow center */}
      <circle cx="670" cy="450" r="220" fill="url(#ringGrad)" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// MOBILE LIST (stacked cards)
// ─────────────────────────────────────────────
function MobileList({
  activeId,
  setActiveId,
}: {
  activeId: number | null;
  setActiveId: (id: number | null) => void;
}) {
  return (
    <div className="flex flex-col gap-3 px-4 pb-10">
      {SERVICES.map((service) => {
        const isActive = activeId === service.id;
        return (
          <motion.div
            key={service.id}
            layout
            onClick={() => setActiveId(isActive ? null : service.id)}
          >
            {/* Card header */}
            <div
              className="rounded-2xl px-5 py-4 cursor-pointer"
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${service.color}20, ${service.color}08)`
                  : "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border: isActive
                  ? `1px solid ${service.color}50`
                  : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span
                    className="font-bold text-base"
                    style={{ color: isActive ? service.color : "rgba(255,255,255,0.9)" }}
                  >
                    {service.title}
                  </span>
                </div>
                <motion.svg
                  animate={{ rotate: isActive ? 180 : 0 }}
                  className="w-4 h-4 text-white/40"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </div>
            </div>

            {/* Expanded content */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className="mt-1 rounded-2xl p-5"
                    style={{
                      background: "rgba(8,12,24,0.7)",
                      backdropFilter: "blur(16px)",
                      border: `1px solid ${service.color}25`,
                    }}
                  >
                    <div
                      className="h-0.5 w-16 rounded-full mb-4"
                      style={{ background: service.color }}
                    />
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <a
                      href="#kontakt"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase"
                      style={{ background: service.color, color: "#0a0c14" }}
                    >
                      Zakažite pregled
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────
export default function ServiceOrbit() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  // Responsive orbit radii
  const RX = 520;
  const RY = 320;

  const activeService = SERVICES.find((s) => s.id === activeId) ?? null;

  return (
    <section
      id="usluge"
      className="relative w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #080c18 0%, #0a0e1e 60%, #06080f 100%)",
        minHeight: "100vh",
      }}
    >
      {/* ── Section Header ── */}
      <div className="relative z-10 pt-16 pb-4 text-center px-6">
        <span
          className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase mb-4"
          style={{ color: "#c9a84c" }}
        >
          <span className="inline-block w-6 h-px bg-[#c9a84c]" />
          Naše Usluge
          <span className="inline-block w-6 h-px bg-[#c9a84c]" />
        </span>
        <h2 className="text-white font-black text-3xl md:text-5xl uppercase leading-tight tracking-tight">
          Sve što vaš osmeh
          <br />
          <span style={{ color: "#c9a84c" }}>zaslužuje</span>
        </h2>
        <p className="text-white/45 text-sm mt-3 max-w-md mx-auto leading-relaxed">
          Kliknite na uslugu da saznate više o tretmanu
        </p>
      </div>

      {/* ── DESKTOP ORBIT LAYOUT ── */}
      <div
        ref={containerRef}
        className="hidden lg:block relative mx-auto z-10 scale-90 xl:scale-100 transition-all duration-300 origin-center"
        style={{ width: "1340px", height: "900px" }}
      >
        {/* Decorative rings */}
        <OrbitRings activeColor={activeService?.color ?? null} />

        {/* Center tooth image with glowing blend */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: "50%",
            top: "50%",
            width: 880,
            height: 880,
            transform: "translate(-50%, -50%)",
            zIndex: 15,
          }}
        >
          {/* Outer glow */}
          <div
            className="absolute inset-0 rounded-full blur-3xl scale-125 transition-colors duration-500"
            style={{
              background: activeService
                ? `${activeService.color}33`
                : "rgba(201,168,76,0.2)",
            }}
          />
          {/* Tooth image masked to blend into background */}
          <motion.div
            className="relative w-full h-full"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              maskImage: "radial-gradient(circle, black 40%, transparent 70%)",
              WebkitMaskImage: "-webkit-radial-gradient(circle, black 40%, transparent 70%)",
            }}
          >
            <Image
              src="/images/tooth-3d.jpeg"
              alt="3D Zub – Dental Plaza"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>

        {/* Orbit cards */}
        {SERVICES.map((service, i) => {
          const pos = getOrbitPosition(i, SERVICES.length, RX, RY);
          return (
            <OrbitCard
              key={service.id}
              service={service}
              isActive={activeId === service.id}
              onClick={() => handleCardClick(service.id)}
              position={pos}
            />
          );
        })}

        {/* Expanded detail panel (bottom of section) */}
        <AnimatePresence mode="wait">
          {activeService && (
            <ExpandedPanel
              key={activeService.id}
              service={activeService}
              onClose={() => setActiveId(null)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* ── MOBILE STACK LAYOUT ── */}
      <div className="lg:hidden mt-8 relative z-10">
        {/* Mobile: tooth image at top */}
        <div className="flex justify-center mb-6">
          <div className="relative" style={{ width: 470, height: 470 }}>
            <div
              className="absolute inset-0 rounded-full blur-2xl scale-150"
              style={{ background: "rgba(201,168,76,0.15)" }}
            />
            <motion.div
              className="relative w-full h-full"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                maskImage: "radial-gradient(circle, black 40%, transparent 70%)",
                WebkitMaskImage: "-webkit-radial-gradient(circle, black 40%, transparent 70%)",
              }}
            >
              <Image
                src="/images/tooth-3d.jpeg"
                alt="3D Zub – Dental Plaza"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>

        <MobileList activeId={activeId} setActiveId={setActiveId} />
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #06080f, transparent)",
        }}
      />
    </section>
  );
}
