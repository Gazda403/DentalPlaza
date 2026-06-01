import React from "react";
import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`}>
      {/* Golden Tooth Icon Image with Screen blend-mode to render clean transparency */}
      <div className="relative w-11 h-11 flex-shrink-0">
        <Image
          src="/images/logo-icon.png"
          alt="Dental Plaza Logo Icon"
          fill
          className="object-contain mix-blend-screen brightness-110 contrast-110"
          priority
        />
      </div>

      {/* Brand Text */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1 text-[22px] md:text-[24px] font-black uppercase tracking-wider">
          <span className="text-white font-light tracking-[0.05em]">DENTAL</span>
          <span className="text-[#c9a84c] tracking-[0.05em]">PLAZA</span>
        </div>
        <span className="text-[7.5px] md:text-[8px] text-white/40 tracking-[0.16em] uppercase mt-1 font-semibold block whitespace-nowrap">
          Centar za savremenu i estetsku stomatologiju
        </span>
      </div>
    </div>
  );
}
