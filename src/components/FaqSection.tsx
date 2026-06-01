"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: "Koliko košta ugrađivanje implantata i od čega zavisi cena?",
        answer: "Cena zavisi od stanja vaše vilične kosti i brenda implantata za koji se odlučite. U Dental Plazi koristimo isključivo sertifikovane švajcarske i italijanske sisteme vrhunskog kvaliteta, a tačnu procenu i plan terapije dobijate potpuno besplatno nakon uvida u Vaš 3D Ortopan snimak."
    },
    {
        question: "Metalkeramika ili cirkon – šta je bolji izbor za krunice?",
        answer: "Cirkonijum-keramika predstavlja apsolutni vrhunac estetske stomatologije zbog svoje biokompatibilnosti, prirodne transparencije i ekstremne čvrstine. Metalkeramika je odlična i ekonomski pristupačnija opcija, ali za savršen premium izgled i zonu osmeha uvek preporučujemo bezmetalni cirkon."
    },
    {
        question: "Koliko dugo traju cirkonijumski zubi i ugrađeni implantati?",
        answer: "Na ugrađene implantate u našoj klinici dobijate zvaničnu doživotnu garanciju, dok cirkonijumski radovi uz pravilnu oralnu higijenu i redovne kontrole mogu trajati decenijama."
    },
    {
        question: "Plašim se bola. Šta je svesna sedacija i kompjuterizovana anestezija?",
        answer: "Naša klinika je specijalizovana za potpuno bezbolne intervencije. Pored kompjuterizovane anestezije koja eliminiše neprijatnost uboda, nudimo i svesnu sedaciju – kontrolisano stanje opuštenosti pod nadzorom anesteziologa, idealno za pacijente sa velikim strahom ili za dugotrajne hirurške zahvate."
    },
    {
        question: "Kako je organizovan prevoz i smeštaj za pacijente iz dijaspore i inostranstva?",
        answer: "Kao lideri u dentalnom turizmu, preuzimamo kompletnu logistiku na sebe. Obezbeđujemo vam VIP transfer sa aerodroma do klinike, kao i potpuno besplatan luksuzni smeštaj u neposrednoj blizini ordinacije tokom trajanja vašeg lečenja."
    }
];

export default function FaqSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-[#0d1a3a] relative overflow-hidden">
            {/* Symmetrical thin gold separation lines stretching from end to end */}
            <div className="flex flex-col gap-1 w-full pb-16">
                <div className="w-full h-[1px] bg-[#c9a84c]/15" />
                <div className="w-full h-[1px] bg-[#c9a84c]/8" />
                <div className="w-full h-[1px] bg-[#c9a84c]/15" />
            </div>

            {/* Subtle background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-[#c9a84c]/[0.02] blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-[#c9a84c] uppercase tracking-widest text-[11px] font-bold mb-4"
                    >
                        SVE NA JEDNOM MESTU
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-white font-bold text-4xl md:text-5xl tracking-tight"
                    >
                        Rešavamo Vaše Nedoumice
                    </motion.h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isActive = activeIndex === index;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                                    isActive 
                                        ? "bg-white/[0.05] border-[#c9a84c]/30 shadow-[0_8px_30px_rgba(201,168,76,0.05)]" 
                                        : "bg-transparent border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
                                }`}
                            >
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none"
                                >
                                    <span className={`text-lg md:text-xl font-semibold pr-8 transition-colors duration-300 ${isActive ? "text-[#c9a84c]" : "text-white"}`}>
                                        {faq.question}
                                    </span>
                                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? "bg-[#c9a84c]/10" : "bg-white/5"}`}>
                                        <ChevronDown 
                                            size={20} 
                                            className={`transition-transform duration-400 ease-in-out ${isActive ? "rotate-180 text-[#c9a84c]" : "text-white/60"}`}
                                        />
                                    </div>
                                </button>
                                
                                <AnimatePresence initial={false}>
                                    {isActive && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                                        >
                                            <div className="px-6 md:px-8 pb-8 text-white/60 text-base md:text-lg leading-relaxed">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
