import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * ==============================================================================
 * APLIKASI UTAMA: App.jsx
 * ==============================================================================
 * FUNGSI:
 * File root/komponen utama yang menggabungkan seluruh bagian halaman portofolio:
 * 1. Navbar: Navigasi kaca bulat mengambang (floating glass pill ala iPhone / macOS)
 * 2. Hero: Bagian perkenalan dengan efek mesin tik & kartu ID lanyard 3D interaktif
 * 3. About: 4 kartu pilar latar belakang dan edukasi UNIKOM
 * 4. Skills: Keahlian teknis dengan filter kategori
 * 5. Projects: Showcase proyek unggulan dengan mockup browser
 * 6. Certificates: Sertifikasi & lisensi resmi
 * 7. Contact: Jalur komunikasi GitHub dan Email
 * 8. Footer: Kaki halaman dengan tahun otomatis
 * ==============================================================================
 */
export default function App() {
  return (
    <div className="min-h-screen ambient-gradient-bg ambient-grid-pattern text-slate-100 selection:bg-indigo-500 selection:text-white flex flex-col font-sans relative">
      
      {/* ================= NAVBAR (FLOATING GLASS DOCK) ================= */}
      <Navbar />

      {/* ================= KONTEN UTAMA HALAMAN ================= */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />
      
    </div>
  );
}
