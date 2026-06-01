"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Image from 'next/image';

export interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    avatar: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Milan Jovanović",
        role: "Pacijent (Implantologija)",
        content: "Mislio sam da je bezbolna intervencija mit, dok nisam došao u Dental Plaza. Stručnost i posvećenost tima su neverovatni. Moj novi osmeh je savršen!",
        avatar: "https://picsum.photos/100/100?random=11"
    },
    {
        id: 2,
        name: "Ana Nikolić",
        role: "Dentalni Turizam",
        content: "VIP tretman od trenutka kada kročite u kliniku. Transfer sa aerodroma i smeštaj su bili besprekorni, a rezultat je iznad svih očekivanja.",
        avatar: "https://picsum.photos/100/100?random=12"
    },
    {
        id: 3,
        name: "Jelena Petrović",
        role: "Pacijent (Keramički Veneeri)",
        content: "Nakon godina skrivanja osmeha, odlučila sam se za keramičke fasete. Tim stručnjaka mi je vratio samopouzdanje. Neizmerno hvala!",
        avatar: "https://picsum.photos/100/100?random=13"
    },
    {
        id: 4,
        name: "Stefan Đorđević",
        role: "Pacijent (Oralna Hirurgija)",
        content: "Kompjuterizovana anestezija je promenila moj pogled na stomatologe. Nisam osetio apsolutno ništa tokom ugradnje implantata.",
        avatar: "https://picsum.photos/100/100?random=14"
    },
    {
        id: 5,
        name: "Nikola Marić",
        role: "Pacijent",
        content: "Najmodernija oprema i prelep ambijent. Osećao sam se kao u luksuznom spa centru, a ne u stomatološkoj ordinaciji. Svaka preporuka.",
        avatar: "https://picsum.photos/100/100?random=15"
    },
    {
        id: 6,
        name: "Marija Ilić",
        role: "Pacijent (Protetika)",
        content: "Njihova sopstvena laboratorija je spas. Sve je bilo gotovo u rekordnom roku, a kvalitet krunica je fantastičan. Izgledaju potpuno prirodno.",
        avatar: "https://picsum.photos/100/100?random=16"
    },
    {
        id: 7,
        name: "Dragan Stanković",
        role: "Pacijent (All-on-4)",
        content: "Doživotna garancija na implantate mi je ulila ogromnu sigurnost. Odlučio sam se za All-on-4 tretman i sada ponovo mogu da jedem sve što poželim.",
        avatar: "https://picsum.photos/100/100?random=17"
    },
    {
        id: 8,
        name: "Tamara Kovačević",
        role: "Pacijent (Estetska Stomatologija)",
        content: "Profesionalnost na najvišem nivou. Ceo proces je bio detaljno objašnjen, a rezultati su prelepi. Sigurno najbolja klinika u regionu.",
        avatar: "https://picsum.photos/100/100?random=18"
    }
];

// Double the list to create the seamless infinite loop
const loopedTestimonials = [...testimonials, ...testimonials];

const CARD_WIDTH = 420;
const CARD_GAP = 24;
const TRACK_WIDTH = (CARD_WIDTH + CARD_GAP) * testimonials.length;

const TestimonialCard: React.FC<{ t: Testimonial }> = ({ t }) => (
    <div
        className="flex-shrink-0 bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(13,26,58,0.08)] hover:shadow-[0_12px_40px_rgba(201,168,76,0.15)] border border-[#0d1a3a]/5 hover:-translate-y-2 transition-all duration-300 cursor-grab active:cursor-grabbing relative overflow-hidden group"
        style={{ width: CARD_WIDTH }}
    >
        {/* Subtle gold glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/0 to-[#c9a84c]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative z-10">
            <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={18} className="fill-[#c9a84c] text-[#c9a84c]" />
                ))}
            </div>
            <p className="text-[#0d1a3a]/80 italic mb-8 leading-relaxed text-base min-h-[100px]">"{t.content}"</p>
            <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-[#c9a84c]/20 shadow-sm object-cover" />
                <div>
                    <h5 className="font-bold text-[#0d1a3a] text-sm tracking-wide">{t.name}</h5>
                    <p className="text-xs text-[#c9a84c] font-semibold tracking-wider uppercase mt-1">{t.role}</p>
                </div>
            </div>
        </div>
    </div>
);

export default function TestimonialsSection() {
    return (
        <section id="iskustva" className="py-24 bg-[#0d1a3a] overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#c9a84c]/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-[#c9a84c] uppercase tracking-widest text-[11px] font-bold mb-4"
                    >
                        ISKUSTVA PACIJENATA
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-white font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight"
                    >
                        Priče Koje Insipirišu
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-6 text-white/60 text-lg max-w-2xl mx-auto"
                    >
                        Pridružite se hiljadama zadovoljnih pacijenata koji su nam poklonili svoje poverenje. Vaš novi osmeh vas čeka.
                    </motion.p>
                </div>
            </div>

            {/* Carousel — full width, bleeds past container */}
            <div className="relative w-full py-4">
                {/* Left fade gradient for premium visual blend */}
                <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#0d1a3a] to-transparent z-20 pointer-events-none" />
                {/* Right fade gradient */}
                <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#0d1a3a] to-transparent z-20 pointer-events-none" />

                <motion.div
                    className="flex"
                    style={{ gap: CARD_GAP, paddingLeft: CARD_GAP, paddingRight: CARD_GAP }}
                    animate={{ x: [`0px`, `-${TRACK_WIDTH}px`] }}
                    transition={{
                        ease: "linear",
                        duration: 35, // Smooth, slow infinite scroll
                        repeat: Infinity,
                    }}
                    drag="x"
                    dragConstraints={{ left: -TRACK_WIDTH, right: 0 }}
                    whileDrag={{ animationPlayState: "paused" } as any}
                >
                    {loopedTestimonials.map((t, i) => (
                        <TestimonialCard key={`${t.id}-${i}`} t={t} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
