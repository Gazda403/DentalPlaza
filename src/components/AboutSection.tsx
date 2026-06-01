"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("de-DE").format(Math.round(latest));
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
}

const STATS = [
  { value: 27, suffix: "", label: "Doktora Stomatologije" },
  { value: 700, suffix: "m²", label: "Nova Moderna Klinika" },
  { value: 20, suffix: "", label: "Vrhunskih Zubnih Tehničara" },
  { value: 15000, suffix: "+", label: "Zadovoljnih Pacijenata sa Implantatima" },
  { value: 13, suffix: "", label: "Najsavremenijih Ordinacija" },
];

const PILLARS = [
  {
    title: "Maksimalna Bezbolnost",
    description: "Primena kompjuterizovane anestezije, svesne sedacije i dentalnih lasera za potpuno bezbrižno iskustvo tokom najkomplikovanijih intervencija.",
  },
  {
    title: "Sopstvena Laboratorija",
    description: "Naša digitalna zubotehnička laboratorija sa 20 tehničara garantuje nenadmašan kvalitet kontrolisan pod našim krovom i najkraće rokove izrade.",
  },
  {
    title: "Lider Dentalnog Turizma",
    description: "Jedna od najvećih klinika u Evropi sa kompletno organizovanom podrškom, VIP transferom i tretmanima koji prate poslednje svetske trendove.",
  },
  {
    title: "Doživotna Sigurnost",
    description: "Specijalizovani za rešavanje najtežih hirurških slučajeva, uz davanje zvanične doživotne garancije na sve ugrađene implantate.",
  },
];

export default function AboutSection() {
  return (
    <section id="o-nama" className="relative w-full py-24 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #ffffff 0%, #e8eeff 35%, #d6ddf5 65%, #f5ead0 100%)",
      }}
    >
      {/* Dark blue + gold corner glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 100%, rgba(10,20,60,0.18) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 0% 0%, rgba(201,168,76,0.18) 0%, transparent 60%)",
        }}
      />
      {/* Top separator line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* 1. HEADER AREA */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#c9a84c] uppercase tracking-widest text-[11px] font-bold mb-4"
          >
            O NAMA
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#0d1a3a] font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight"
          >
            Standard Izvrsnosti U Regionu
          </motion.h2>
        </div>

        {/* 2. FEATURED BANNER IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[21/9] md:aspect-[24/9] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(13,26,58,0.10)] border border-[#0d1a3a]/10 mb-20 group"
        >
          <Image
            src="/images/team-panorama.png"
            alt="Dental Plaza Tim"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 1280px) 100vw, 1280px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        </motion.div>

        {/* 3. NUMBERS OF TRUST GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 mb-24">
          {STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-[#0d1a3a] mb-2 tracking-tighter flex items-center">
                <AnimatedCounter value={stat.value} />
                <span className="text-[#c9a84c] ml-1">{stat.suffix}</span>
              </div>
              <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-semibold max-w-[160px] leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 4. VALUE PILLARS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white/70 border border-[#0d1a3a]/8 rounded-2xl p-8 backdrop-blur-sm shadow-[0_4px_20px_rgba(13,26,58,0.06)] hover:bg-white/90 hover:shadow-[0_8px_30px_rgba(13,26,58,0.1)] hover:border-[#c9a84c]/30 transition-all duration-300 flex flex-col"
            >
              <div className="w-10 h-10 rounded-full bg-[#c9a84c]/10 flex items-center justify-center mb-6">
                <div className="w-2 h-2 rounded-full bg-[#c9a84c] shadow-[0_0_10px_rgba(201,168,76,0.5)]" />
              </div>
              <h3 className="text-[#0d1a3a] font-bold text-lg mb-4">{pillar.title}</h3>
              <p className="text-[#0d1a3a]/60 text-sm leading-relaxed flex-grow">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
