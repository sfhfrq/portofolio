import React from 'react';
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

/**
 * ==============================================================================
 * KOMPONEN: Projects (Showcase Proyek Unggulan)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan daftar proyek perangkat lunak unggulan lengkap dengan:
 * - Mockup antarmuka browser ala macOS dark theme (dengan titik merah, kuning, hijau).
 * - Kategori proyek & badge status (Production Ready / Live).
 * - Deskripsi arsitektur dan teknologi yang digunakan.
 * - Tombol link ke GitHub repository dan Live Demo.
 * 
 * CARA MENGUBAH:
 * - Tambah atau ubah proyek di `src/data/portfolioData.js` pada bagian `projectsData`.
 * - Anda dapat mengubah link GitHub `repoUrl` maupun `demoUrl`.
 * ==============================================================================
 */
export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 bg-[#070B14]/90 border-t border-slate-800/80">
      {/* Pendaran ambient ungu gelap */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Bagian Projects */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold block mb-3">
              SELECTED WORKS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Proyek Unggulan
            </h2>
            <p className="text-slate-400 text-base md:text-lg">
              Aplikasi nyata yang mendemonstrasikan implementasi backend yang aman dan frontend yang rapi.
            </p>
          </div>
        </ScrollReveal>

        {/* Daftar Kartu Proyek */}
        <div className="flex flex-col gap-10">
          {projectsData.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 150}>
              <article className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/90 overflow-hidden hover:border-slate-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(99,102,241,0.15)] transition-all duration-300">
                
                {/* Kolom Kiri: Mockup Frame Jendela Browser */}
                <div className="lg:col-span-5 bg-slate-950/80 p-6 sm:p-9 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-800/80">
                  <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden">
                    
                    {/* Header Jendela Browser dengan Titik Berwarna */}
                    <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-950 border-b border-slate-800">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(244,63,94,0.5)]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,0.5)]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shadow-[0_0_6px_rgba(16,185,129,0.5)]"></span>
                      <span className="ml-2 font-mono text-[10px] text-slate-400">
                        {project.urlPreview}
                      </span>
                    </div>

                    {/* Grafik Wireframe Antarmuka di Dalam Mockup */}
                    <div className="p-5">
                      {project.mockupType === 'complex' ? (
                        <div className="flex gap-3">
                          {/* Sidebar Mockup */}
                          <div className="w-1/3 h-28 bg-slate-800/50 border border-slate-700/60 rounded-md"></div>
                          {/* Konten Utama Mockup */}
                          <div className="flex-1 p-2.5 bg-slate-800/40 border border-slate-700/60 rounded-md flex flex-col gap-2.5">
                            <div className="w-2/5 h-2 bg-indigo-500/50 rounded"></div>
                            <div className="flex gap-2">
                              <div className="flex-1 h-10 bg-slate-800/80 border border-slate-700/50 rounded"></div>
                              <div className="flex-1 h-10 bg-slate-800/80 border border-slate-700/50 rounded"></div>
                            </div>
                            <div className="w-4/5 h-2 bg-slate-700 rounded"></div>
                            <div className="w-3/5 h-2 bg-slate-700 rounded"></div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2.5 p-2 bg-slate-800/40 border border-slate-700/60 rounded-md">
                          <div className="w-3/5 h-2.5 bg-cyan-400/60 rounded"></div>
                          <div className="flex gap-2">
                            <div className="flex-1 h-12 bg-slate-800/80 border border-slate-700/60 rounded"></div>
                            <div className="flex-1 h-12 bg-slate-800/80 border border-slate-700/60 rounded"></div>
                            <div className="flex-1 h-12 bg-slate-800/80 border border-slate-700/60 rounded"></div>
                          </div>
                          <div className="w-4/5 h-2 bg-slate-700 rounded"></div>
                        </div>
                      )}
                    </div>

                  </div>
                </div>

                {/* Kolom Kanan: Rincian Proyek */}
                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                  
                  {/* Badge Kategori & Status */}
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span className="font-mono text-xs font-semibold text-indigo-400 uppercase">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.25)]">
                      <CheckCircle2 size={11} />
                      <span>{project.status}</span>
                    </span>
                  </div>

                  {/* Judul Proyek */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                    {project.title}
                  </h3>

                  {/* Deskripsi */}
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Stack Teknologi (Tech Tags) */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium bg-slate-800/90 border border-slate-700/80 text-slate-300 px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Tombol Tautan Aksi */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-950 text-xs sm:text-sm font-bold transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.35)]"
                    >
                      <Github size={15} />
                      <span>Lihat Repository</span>
                    </a>
                  </div>

                </div>

              </article>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
