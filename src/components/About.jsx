import React from 'react';
import { GraduationCap, Server, Layout, Cpu } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

/**
 * ==============================================================================
 * KOMPONEN: About (Tentang Saya & Pilar Keahlian)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan 4 pilar latar belakang:
 * 1. Edukasi di Universitas Komputer Indonesia (UNIKOM)
 * 2. Arsitektur Backend & Keamanan
 * 3. Frontend & User Experience
 * 4. Continuous Engineering & Multi-Language Problem Solving
 * 
 * CARA MENGUBAH:
 * - Ubah teks atau ikon di `src/data/portfolioData.js` pada array `aboutData`.
 * ==============================================================================
 */

// Pemetaan nama ikon string ke komponen Lucide React
const iconMap = {
  GraduationCap: GraduationCap,
  Server: Server,
  Layout: Layout,
  Cpu: Cpu,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-[#070B14]/80 border-t border-slate-800/80">
      {/* Pendaran ambient ungu di belakang section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-72 bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Bagian About */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold block mb-3">
              ABOUT ME
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Rekayasa Solusi Melalui Kode yang Bersih
            </h2>
            <p className="text-slate-400 text-base md:text-lg">
              Memadukan pemahaman logika server-side yang ketat dengan antarmuka web modern yang efisien.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid 2 Kolom x 2 Baris Kartu About */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {aboutData.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Cpu;
            return (
              <ScrollReveal key={item.id} delay={index * 120}>
                <div className="group h-full p-8 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-indigo-500/60 hover:bg-slate-900/90 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(99,102,241,0.15)] hover:-translate-y-1 transition-all duration-300">
                  {/* Kotak Ikon dengan Efek Glow Hover */}
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-indigo-400 mb-5 shadow-inner group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all duration-300">
                    <IconComponent size={24} strokeWidth={1.75} />
                  </div>
                  
                  {/* Judul Pilar */}
                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {item.title}
                  </h3>

                  {/* Subjudul (misal: nama kampus UNIKOM) */}
                  {item.subtitle && (
                    <p className="text-sm font-semibold text-indigo-300 mb-2">
                      {item.subtitle}
                    </p>
                  )}

                  {/* Paragraf Penjelasan */}
                  <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
