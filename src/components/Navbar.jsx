import React, { useState, useEffect } from 'react';
import { Menu, X, Github, ArrowRight, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

/**
 * ==============================================================================
 * KOMPONEN: Navbar (Navigasi Floating Kaca Bulat ala iPhone / macOS Dock)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan bar navigasi mengambang (floating dock pill) di bagian atas layar:
 * - Bentuk melengkung penuh (rounded-full) terinspirasi Dynamic Island iPhone & macOS Glass Dock.
 * - Efek kaca buram (ultra-frosted glassmorphism) dengan border tipis bercahaya.
 * - Otomatis mendeteksi section mana yang sedang dilihat (Scrollspy) dan menyorot tombol yang aktif.
 * - Dilengkapi menu popup kaca gelap untuk tampilan mobile (HP).
 * 
 * CARA MENGUBAH:
 * - Untuk menambah menu navigasi baru: tambahkan objek ke array `navItems` di bawah.
 * - Untuk mengatur ketinggian floating: ubah class `top-4 md:top-6` pada elemen `<header>`.
 * ==============================================================================
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Daftar tautan menu navigasi
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' }, // Menu sertifikat baru
    { label: 'Contact', href: '#contact' },
  ];

  // Efek scrollspy untuk mendeteksi section yang sedang aktif
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      const sections = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fungsi scroll halus saat menu diklik
  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ================= FLOATING GLASS PILL NAVBAR (MACBOOK / IPHONE DOCK) ================= */}
      <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-4xl transition-all duration-300">
        <div className="bg-[#030712]/75 backdrop-blur-2xl border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6),0_0_25px_rgba(99,102,241,0.15)] rounded-full px-5 md:px-7 py-2.5 md:py-3 flex items-center justify-between">
          
          {/* Logo Brand dengan Dot Biru/Sian Menyala */}
          <a
            href="#home"
            className="text-base md:text-lg font-bold tracking-tight text-white group flex items-center gap-1.5 shrink-0"
          >
            <span className="bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
              {personalInfo.logoText}
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_#38bdf8] transition-all"></span>
          </a>

          {/* Navigasi Desktop: Pil Menu Berkelompok */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 rounded-full px-3 py-1">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <li key={item.href}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Tombol Kontak (Desktop) & Hamburger (Mobile) */}
          <div className="flex items-center gap-2"> 

            {/* Tombol Hamburger Menu Pada HP */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-colors"
              aria-label="Buka Menu"
            >
              <Menu size={20} />
            </button>
          </div>

        </div>
      </header>

      {/* ================= MODAL MENU KACA GELAP UNTUK MOBILE (HP) ================= */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Latar Belakang Buram Gelap */}
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-xl animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Panel Modal Kaca */}
          <div className="relative w-full max-w-sm bg-slate-900/95 backdrop-blur-2xl border border-slate-700/80 shadow-2xl rounded-3xl p-6 z-10 transform transition-all">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                <Sparkles size={13} className="text-indigo-400" />
                Menu Navigasi
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="Tutup Menu"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="flex flex-col gap-2 mb-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <li key={item.href}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full text-left px-4 py-3 rounded-2xl text-base font-semibold transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] border border-indigo-400/30'
                          : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 border border-slate-700/60 hover:translate-x-1'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={16} className={isActive ? 'opacity-100' : 'opacity-40'} />
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="pt-2 border-t border-slate-800">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white hover:bg-slate-100 text-slate-950 text-sm font-bold transition-all shadow-md"
              >
                <Github size={18} />
                <span>Buka GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
