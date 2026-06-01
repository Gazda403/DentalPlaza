import React from 'react';
import Link from 'next/link';

export default function CenovnikPage() {
    return (
        <main className="min-h-screen bg-[#0d1a3a] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#c9a84c]/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 text-center max-w-md mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Cenovnik</h1>
                <p className="text-white/60 mb-8 text-lg">
                    Stranica je trenutno u izradi. Uskoro ćete ovde moći da pogledate naš kompletan cenovnik usluga.
                </p>
                <Link 
                    href="/" 
                    className="inline-block bg-gradient-to-r from-[#c9a84c] to-[#b5933c] hover:from-[#d4b355] hover:to-[#c29f44] text-[#0d1a3a] font-bold px-8 py-3 rounded-full tracking-wide uppercase transition-all duration-300 shadow-lg hover:shadow-[#c9a84c]/20"
                >
                    Nazad na početnu
                </Link>
            </div>
        </main>
    );
}
