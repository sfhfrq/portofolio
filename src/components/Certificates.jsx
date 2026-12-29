import React, { useState } from 'react';
import { Award, ExternalLink, ShieldCheck, Copy, Check, Eye, Download, X, Sparkles } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

/**
 * ==============================================================================
 * KOMPONEN: Certificates (Sertifikasi & Lisensi)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan sertifikasi resmi dengan preview visual sertifikat, tombol salin ID,
 * dan modal preview resolusi tinggi / unduh PDF.
 * 
 * CARA MENGUBAH DATA:
 * Buka file `src/data/portfolioData.js` pada bagian `certificatesData`.
 * ==============================================================================
 */
export default function Certificates() {
  const [copiedId, setCopiedId] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  // Fungsi untuk menyalin Credential ID ke clipboard
  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="certificates" className="relative py-20 md:py-28 bg-[#030712] border-t border-slate-800/80">
      {/* Pendaran cahaya ambient gradasi di belakang section */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header Bagian Sertifikat */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold block mb-3">
              CREDENTIALS &amp; LICENSES
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Sertifikasi &amp; Lisensi Resmi
            </h2>
            <p className="text-slate-400 text-base md:text-lg">
              Bukti verifikasi kompetensi teknis, standar keahlian AI, dan penguasaan teknologi.
            </p>
          </div>
        </ScrollReveal>

        {/* Tampilan Sertifikat Unggulan (Featured Showcase) */}
        <div className="max-w-4xl mx-auto">
          {certificatesData.map((cert) => (
            <ScrollReveal key={cert.id} delay={100}>
              <div className="group rounded-3xl bg-slate-900/60 backdrop-blur-2xl border border-slate-800/90 overflow-hidden hover:border-indigo-500/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
                  
                  {/* Kolom Kiri: Visual Preview Sertifikat Asli */}
                  <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-950/80 border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col items-center justify-center relative">
                    <div className="relative group/preview w-full rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-white/5 cursor-pointer"
                         onClick={() => setPreviewImage(cert.image || cert.verifyUrl)}>
                      {/* Gambar Sertifikat Asli */}
                      <img
                        src={cert.image || `${import.meta.env.BASE_URL}certificate-gemini.png`}
                        alt={cert.title}
                        className="w-full h-auto object-cover group-hover/preview:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      {/* Overlay Efek Hover Zoom */}
                      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-white text-xs font-semibold">
                        <Eye size={18} className="text-cyan-400" />
                        <span>Klik untuk Perbesar</span>
                      </div>
                    </div>

                    <p className="mt-3 text-[11px] font-mono text-slate-500 text-center flex items-center gap-1.5">
                      <Sparkles size={12} className="text-indigo-400" />
                      Google for Education Certified
                    </p>
                  </div>

                  {/* Kolom Kanan: Rincian Kualifikasi & Aksi */}
                  <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                    <div>
                      {/* Baris Atas: Badge Organisasi & Masa Berlaku */}
                      <div className="flex items-center justify-between mb-3.5 flex-wrap gap-2">
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-600/20 to-indigo-600/20 text-blue-300 border border-blue-500/40 font-semibold flex items-center gap-1.5">
                          <Award size={14} className="text-cyan-400" />
                          {cert.category || "Universitas"}
                        </span>
                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-400 border border-slate-700/80 font-medium">
                          {cert.date}
                        </span>
                      </div>

                      {/* Judul & Penerbit */}
                      <h3 className="text-2xl font-bold text-white mb-1.5 group-hover:text-indigo-300 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-sm font-semibold text-cyan-400 mb-4 flex items-center gap-1.5">
                        <ShieldCheck size={16} className="text-cyan-400" />
                        <span>{cert.issuer}</span>
                      </p>

                      {/* Deskripsi Resmi */}
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                        {cert.description}
                      </p>

                      {/* Tags Keahlian / Kompetensi */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs font-medium bg-slate-800/90 text-slate-300 border border-slate-700/80 px-2.5 py-1 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Baris Bawah: Credential ID & Tombol Unduh / Lihat PDF */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs">
                        <span className="text-[10px] text-slate-500">ID:</span>
                        <span className="text-[11px] font-medium text-slate-300">{cert.credentialId}</span>
                        <button
                          onClick={() => handleCopy(cert.id, cert.credentialId)}
                          title="Salin Credential ID"
                          className="p-1 hover:text-white transition-colors"
                        >
                          {copiedId === cert.id ? (
                            <Check size={13} className="text-emerald-400" />
                          ) : (
                            <Copy size={13} />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Tombol Perbesar Foto */}
                        <button
                          onClick={() => setPreviewImage(cert.image || cert.verifyUrl)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 px-3 py-2 rounded-xl transition-all"
                        >
                          <Eye size={14} />
                          <span>Lihat Sertifikat</span>
                        </button>

                        {/* Tombol Buka File PDF Asli */}
                        <a
                          href={cert.pdfUrl || cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-white hover:bg-slate-100 px-3.5 py-2 rounded-xl transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                        >
                          <Download size={14} />
                          <span>Unduh PDF</span>
                        </a>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* ================= MODAL LIGHTBOX PREVIEW SERTIFIKAT ================= */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-3xl p-4 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800 px-2">
              <span className="text-xs font-mono font-semibold text-slate-400 flex items-center gap-1.5">
                <Award size={14} className="text-cyan-400" />
                Preview Sertifikat Resmi
              </span>
              <button
                onClick={() => setPreviewImage(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Gambar Resolusi Penuh */}
            <div className="max-h-[80vh] overflow-auto rounded-2xl flex items-center justify-center bg-white/5">
              <img
                src={previewImage}
                alt="Certificate Full View"
                className="w-full h-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
