import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

// Inline SVGs for social icons removed from lucide-react v1.x
const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
);
const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

export default function Footer() {
    return (
        <>
            <footer className="bg-[#0d1a3a] pt-20 pb-24 md:pb-12 border-t border-white/5 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
                        {/* Column 1: Logo & Tagline */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-white tracking-tight">Dental<span className="text-[#c9a84c]">Plaza</span></h3>
                            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                                Centar za savremenu i estetsku stomatologiju. Vaš osmeh je naše remek-delo.
                            </p>
                            <div className="flex space-x-4">
                                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#c9a84c] hover:text-[#0d1a3a] transition-colors duration-300">
                                    <InstagramIcon />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#c9a84c] hover:text-[#0d1a3a] transition-colors duration-300">
                                    <FacebookIcon />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#c9a84c] hover:text-[#0d1a3a] transition-colors duration-300">
                                    <Mail size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Column 2: Radno Vreme */}
                        <div className="space-y-6">
                            <h4 className="text-white font-semibold tracking-wide uppercase text-sm">Radno Vreme</h4>
                            <ul className="space-y-4 text-sm text-white/60">
                                <li className="flex items-start gap-3">
                                    <Clock size={18} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-white font-medium mb-1">Ponedeljak - Petak</p>
                                        <p>08:00 - 21:00h</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Clock size={18} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-white font-medium mb-1">Subota</p>
                                        <p>08:00 - 15:00h</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-[#c9a84c] mt-2">
                                        Rad u dve smene
                                    </span>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3: Kontakt i Lokacija */}
                        <div className="space-y-6">
                            <h4 className="text-white font-semibold tracking-wide uppercase text-sm">Kontakt i Lokacija</h4>
                            <ul className="space-y-4 text-sm text-white/60">
                                <li className="flex items-start gap-3">
                                    <MapPin size={18} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                                    <p>Skenderbegova 3<br />Stari Grad, 11000 Beograd</p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Phone size={18} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                                    <div className="space-y-1">
                                        <p>+381 63 800 44 00</p>
                                        <p>+381 69 44 000 55</p>
                                        <p>+381 69 550 10 10</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Mail size={18} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                                    <p>office@dentalplaza.rs</p>
                                </li>
                            </ul>
                        </div>

                        {/* Column 4: Brzi linkovi */}
                        <div className="space-y-6">
                            <h4 className="text-white font-semibold tracking-wide uppercase text-sm">Brzi Linkovi</h4>
                            <ul className="space-y-3 text-sm text-white/60">
                                <li><Link href="#" className="hover:text-[#c9a84c] transition-colors duration-200">Naše Usluge</Link></li>
                                <li><Link href="/cenovnik" className="hover:text-[#c9a84c] transition-colors duration-200">Cenovnik</Link></li>
                                <li><Link href="#" className="hover:text-[#c9a84c] transition-colors duration-200">Galerija Radova</Link></li>
                                <li><Link href="#" className="hover:text-[#c9a84c] transition-colors duration-200">Dentalni Turizam</Link></li>
                                <li><Link href="#" className="hover:text-[#c9a84c] transition-colors duration-200">Politika Privatnosti</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
                        <p>&copy; {new Date().getFullYear()} Dental Plaza. Sva prava zadržana.</p>
                        <p className="mt-2 md:mt-0">Premium Dental Care in Belgrade</p>
                    </div>
                </div>
            </footer>

            {/* MOBILE STICKY CTA TRAKA */}
            <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-safe">
                <div className="bg-[#0d1a3a]/80 backdrop-blur-xl border-t border-white/10 px-4 py-4 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
                    <a 
                        href="tel:+381638004400"
                        className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#c9a84c] to-[#b5933c] hover:from-[#d4b355] hover:to-[#c29f44] text-[#0d1a3a] font-bold text-sm tracking-wider uppercase py-4 px-6 rounded-xl shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all active:scale-[0.98]"
                    >
                        <Phone size={18} className="fill-[#0d1a3a] text-[#0d1a3a]" />
                        <span>Zakaži Besplatan Pregled</span>
                    </a>
                </div>
            </div>
        </>
    );
}
