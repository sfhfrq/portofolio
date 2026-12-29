import React from 'react';
import { personalInfo } from '../data/portfolioData';

/**
 * ==============================================================================
 * KOMPONEN: Footer (Bagian Kaki Halaman)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan logo brand, profesi ringkas, dan teks hak cipta (&copy;) dengan
 * tahun saat ini yang berjalan otomatis secara dinamis (`new Date().getFullYear()`).
 * 
 * CARA MENGUBAH:
 * - Nama dan logo diatur di `src/data/portfolioData.js`.
 * ==============================================================================
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] border-t border-slate-800/80 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        {/* Brand & Tagline */} 
        <div>
          <a
            href="#home"
            className="text-lg font-bold tracking-tight text-white group flex items-center justify-center sm:justify-start gap-1"
          >
            <span>{personalInfo.logoText}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
          </a>
          <p className="text-xs text-slate-500 mt-1">
            Software Engineer &amp; Full-Stack Developer
          </p>
        </div>

        {/* Hak Cipta & Tahun Otomatis */}
        <p className="text-xs text-slate-500">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
