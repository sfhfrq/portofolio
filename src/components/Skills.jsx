import React, { useState } from 'react';
import { skillCategories, skillsData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

/**
 * ==============================================================================
 * KOMPONEN: Skills (Keahlian & Stack Teknologi)
 * ==============================================================================
 * FUNGSI:
 * - Menampilkan daftar keahlian pemrograman, framework, database, dan tools.
 * - Tombol filter interaktif berdasarkan kategori (Semua, Languages, Frontend, dll).
 * - Animasi responsif saat kartu berganti kategori.
 * 
 * CARA MENGUBAH:
 * - Tambah/kurang keahlian: buka file `src/data/portfolioData.js` pada array `skillsData`.
 * - Tambah/kurang kategori filter: ubah array `skillCategories` di file yang sama.
 * ==============================================================================
 */
export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Menyaring skill sesuai kategori yang dipilih
  const filteredSkills =
    selectedCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-20 md:py-28 bg-[#030712] border-t border-slate-800/80">
      {/* Pendaran ambient sian di samping kanan */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Bagian Skills */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold block mb-3">
              TECHNICAL CAPABILITIES
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Keahlian &amp; Stack Teknologi
            </h2>
            <p className="text-slate-400 text-base md:text-lg">
              Daftar teknologi dan konsep rekayasa yang saya kuasai dan gunakan dalam pengembangan proyek riil.
            </p>
          </div>
        </ScrollReveal>

        {/* Tombol Tab Filter Kategori */}
        <ScrollReveal delay={150}>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-2.5 mb-12">
            {skillCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 border ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white border-transparent shadow-[0_0_15px_rgba(99,102,241,0.4)] scale-105'
                      : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Grid Kartu Keahlian */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill, index) => (
            <ScrollReveal key={skill.name} delay={(index % 4) * 80}>
              <div className="h-full p-5 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-900/90 hover:shadow-[0_10px_25px_rgba(0,0,0,0.5),0_0_15px_rgba(99,102,241,0.15)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="font-bold text-white text-base group-hover:text-indigo-300 transition-colors">
                      {skill.name}
                    </h3>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-700/50 font-medium">
                      {skill.tag}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
