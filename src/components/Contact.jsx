import React from 'react';
import { Github, Mail, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

/**
 * ==============================================================================
 * KOMPONEN: Contact (Jalur Komunikasi & Kolaborasi)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan channel kontak interaktif untuk menghubungkan pengunjung dengan Anda:
 * 1. Tautan repositori GitHub
 * 2. Alamat email langsung via Gmail
 * 
 * CARA MENGUBAH:
 * - Ubah alamat email dan link GitHub langsung di `src/data/portfolioData.js`.
 * ==============================================================================
 */
export default function Contact() {
  const contactChannels = [
    {
      id: 'github',
      label: 'GitHub Repository',
      value: `github.com/${personalInfo.githubUsername}`,
      href: personalInfo.githubUrl,
      icon: Github,
      external: true,
    },
    {
      id: 'email',
      label: 'Direct Email',
      value: personalInfo.email,
      href: personalInfo.gmailComposeUrl || `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`,
      icon: Mail,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-[#030712] border-t border-slate-800/80">
      {/* Pendaran ambient ungu di bagian bawah */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl h-80 bg-gradient-to-tr from-indigo-600/15 via-purple-600/10 to-transparent rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 rounded-3xl p-8 sm:p-14 shadow-2xl">
            
            {/* Header Bagian Kontak */}
            <div className="text-center max-w-lg mx-auto mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold block mb-3">
                GET IN TOUCH
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3.5">
                Mari Berdiskusi atau Berkolaborasi
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Tertarik merekrut, mendiskusikan peluang proyek, atau berkolaborasi dalam rekayasa perangkat lunak? Silakan hubungi saya melalui jalur resmi di bawah ini.
              </p>
            </div>

            {/* Daftar Kartu Saluran Kontak */}
            <div className="flex flex-col gap-3.5">
              {contactChannels.map((channel, idx) => {
                const IconComp = channel.icon;
                return (
                  <ScrollReveal key={channel.id} delay={idx * 100}>
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900/90 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(99,102,241,0.2)] hover:translate-x-1 transition-all duration-200"
                    >
                      <div className="flex items-center gap-4">
                        {/* Ikon Channel Kontak */}
                        <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-indigo-400 shadow-inner group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_0_12px_rgba(99,102,241,0.5)] transition-all duration-300">
                          <IconComp size={20} strokeWidth={1.8} />
                        </div>
                        {/* Keterangan & Nilai Kontak */}
                        <div>
                          <span className="block text-xs font-semibold text-slate-500">
                            {channel.label}
                          </span>
                          <span className="text-sm sm:text-base font-bold text-slate-200 group-hover:text-white transition-colors">
                            {channel.value}
                          </span>
                        </div>
                      </div>

                      {/* Panah Arah Kanan */}
                      <ArrowRight
                        size={18}
                        className="text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all"
                      />
                    </a>
                  </ScrollReveal>
                );
              })}
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
