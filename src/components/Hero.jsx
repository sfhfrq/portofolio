import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import LanyardCard from './LanyardCard';
import ScrollReveal from './ScrollReveal';

/**
 * ==============================================================================
 * KOMPONEN: Hero (Bagian Utama / Perkenalan Portofolio)
 * ==============================================================================
 * FUNGSI:
 * - Menampilkan sapaan utama, nama developer dengan teks gradasi menyala.
 * - Animasi Mesin Tik (Typewriter Effect) yang mengetik dan menghapus role bergantian.
 * - Status ketersediaan kerja (Live Indicator hijau berkedip).
 * - Tombol Call-to-Action (CTA) "Lihat Proyek" dan "Hubungi Saya".
 * - Menyematkan komponen LanyardCard (kartu 3D interaktif + foto profil) di kolom kanan.
 * 
 * CARA MENGUBAH:
 * - Teks nama, bio, dan role diatur langsung di `src/data/portfolioData.js`.
 * - Kecepatan ketik dapat diatur pada timeout: `90` (kecepatan mengetik) & `45` (kecepatan menghapus).
 * ==============================================================================
 */
export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Logika animasi mesin tik (Typewriter)
  useEffect(() => {
    const roles = personalInfo.roles;
    const currentFullRole = roles[currentRoleIndex];
    let timer;

    if (!isDeleting) {
      if (displayText.length < currentFullRole.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullRole.slice(0, displayText.length + 1));
        }, 90);
      } else {
        // Tahan teks selama 2.6 detik sebelum mulai menghapus
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2600);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFullRole.slice(0, displayText.length - 1));
        }, 45);
      } else {
        setIsDeleting(false);
        // Pindah ke role berikutnya
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Pendaran cahaya ambient gradasi di background */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Kolom Kiri: Biodata & Efek Ketik */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Badge Status Kerja Aktif */}
            <ScrollReveal delay={100}>
            </ScrollReveal>

            {/* Judul Utama / Nama Developer */}
            <ScrollReveal delay={200}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.14] mb-4">
                Halo, saya <br />
                <span className="bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
            </ScrollReveal>

            {/* Role Berjalan (Animasi Mesin Tik) */}
            <ScrollReveal delay={300}>
              <div className="flex items-center justify-center lg:justify-start text-xl sm:text-2xl font-semibold text-white mb-6 min-h-[40px]">
                <span className="text-slate-400 font-medium">Software Engineer & &nbsp;</span>
                <span className="text-indigo-400 font-bold border-b-2 border-indigo-400 inline-block shadow-[0_2px_10px_rgba(99,102,241,0.3)]">
                  {displayText}
                  <span className="animate-pulse ml-0.5 text-cyan-400">|</span>
                </span>
              </div>
            </ScrollReveal>

            {/* Deskripsi Profil Ringkas */}
            <ScrollReveal delay={400}>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl mb-8">
                {personalInfo.bio}
              </p>
            </ScrollReveal>

            {/* Tombol CTA (Lihat Proyek & Hubungi) */}
            <ScrollReveal delay={500}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-9">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm md:text-base shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Lihat Proyek</span>
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-semibold text-sm md:text-base border border-slate-700/80 hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
                >
                  Hubungi Saya
                </a>
              </div>
            </ScrollReveal>

            {/* Info Lokasi & GitHub */}
            <ScrollReveal delay={600}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-slate-400">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/80 border border-slate-800 rounded-full text-slate-300 hover:text-white hover:border-slate-600 transition-all font-medium backdrop-blur-sm"
                >
                  <Github size={15} />
                  <span>{personalInfo.githubUsername}</span>
                </a>
                <span className="text-slate-700">•</span>
                <div className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-slate-500" />
                  <span>{personalInfo.subLocation}</span>
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* Kolom Kanan: Kartu Lanyard Fisik 3D Interaktif */}
          <div className="lg:col-span-5 flex justify-center order-first lg:order-last">
            <LanyardCard />
          </div>

        </div>
      </div>
    </section>
  );
}
