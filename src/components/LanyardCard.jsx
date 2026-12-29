import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { MapPin, GripHorizontal, Cpu } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

/**
 * ==============================================================================
 * KOMPONEN: LanyardCard (Kartu Tali Gantungan ID 3D Interaktif)
 * ==============================================================================
 * FUNGSI:
 * Menampilkan kartu identitas fisik realistis yang terhubung dengan tali (strap).
 * - Tali melengkung dinamis mengikuti posisi kartu menggunakan SVG kurva Bezier (Q).
 * - Dilengkapi simulasi fisika: kartu dapat ditarik menggunakan mouse/touch (GSAP Draggable),
 *   dan akan membal elastis kembali ke posisi awal saat dilepas.
 * - Berayun pelan saat halaman di-scroll (Scroll Inertia).
 * - Menampilkan FOTO PROFIL asli pengguna dengan frame portrait full-body.
 * 
 * CARA MENGUBAH:
 * - Ganti foto profil: ubah file `public/profile.png` atau ubah `personalInfo.profileImage` di `src/data/portfolioData.js`.
 * - Ubah teks nama/role/lokasi di `src/data/portfolioData.js`.
 * - Atur posisi fokus foto: cari class `object-[center_48%]` di bawah dan sesuaikan persentasenya.
 * ==============================================================================
 */

// Mendaftarkan plugin Draggable GSAP di sisi client
if (typeof window !== 'undefined') {
  gsap.registerPlugin(Draggable);
}

export default function LanyardCard() {
  const cardRef = useRef(null);
  const strapPathRef = useRef(null);
  const rigRef = useRef(null);
  const draggableInstanceRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const strapPath = strapPathRef.current;
    const rig = rigRef.current;

    if (!card || !strapPath || !rig) return;

    // Titik jangkar atas gantungan tali (tengah atas canvas SVG)
    const anchorX = 150;
    const anchorY = 0;

    /**
     * FUNGSI UPDATE TALI (STRAP CURVE):
     * Menghitung kurva kuadratik Bezier (M start Q control end)
     * agar tali selalu menempel tepat di pengait kartu.
     */
    const updateStrap = (currentX = 0, currentY = 0) => {
      const validX = isNaN(currentX) ? 0 : currentX;
      const validY = isNaN(currentY) ? 0 : currentY;

      const targetX = anchorX + validX;
      const targetY = 140 + validY; // 140 adalah koordinat Y posisi pengait kartu
      const controlX = anchorX + validX * 0.45;
      const controlY = anchorY + (targetY - anchorY) * 0.55;

      // Update path d agar kurva tali langsung terbentuk tanpa delay
      strapPath.setAttribute(
        'd',
        `M ${anchorX} ${anchorY} Q ${controlX} ${controlY} ${targetX} ${targetY}`
      );
    };

    // 1. Langsung inisialisasi bentuk tali saat pertama kali dimuat (tidak akan hilang saat refresh)
    updateStrap(0, 0);

    // 2. Animasi ayunan elastis saat pertama kali halaman terbuka
    const introAnim = gsap.fromTo(
      card,
      { y: -50, rotation: 10 },
      {
        y: 0,
        rotation: 0,
        duration: 1.6,
        ease: 'elastic.out(1.1, 0.35)',
        onUpdate: () => {
          const cx = gsap.getProperty(card, 'x') || 0;
          const cy = gsap.getProperty(card, 'y') || 0;
          updateStrap(cx, cy);
        },
      }
    );

    // Update tali di awal animasi intro agar tersambung sempurna sejak milidetik pertama
    updateStrap(0, -50);

    // 3. Konfigurasi GSAP Draggable (Bisa ditarik ke segala arah)
    const draggable = Draggable.create(card, {
      type: 'x,y',
      bounds: { minX: -140, maxX: 140, minY: -40, maxY: 120 },
      edgeResistance: 0.65,
      onDrag: function () {
        const tilt = this.x * 0.22;
        gsap.set(card, { rotation: tilt });
        updateStrap(this.x, this.y);
      },
      // Saat kartu dilepas: membal kembali ke posisi semula (spring effect)
      onRelease: function () {
        gsap.to(card, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.4,
          ease: 'elastic.out(1.1, 0.35)',
          onUpdate: () => {
            const cx = gsap.getProperty(card, 'x') || 0;
            const cy = gsap.getProperty(card, 'y') || 0;
            updateStrap(cx, cy);
          },
        });
      },
    })[0];

    draggableInstanceRef.current = draggable;

    // 4. Efek inersia scroll: kartu berayun halus ketika halaman di-scroll
    let lastScrollY = window.scrollY;
    let scrollTimeout;

    const handleScroll = () => {
      if (draggable && draggable.isDragging) return;

      const deltaY = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;

      const swingForce = Math.max(Math.min(deltaY * 0.2, 10), -10);

      gsap.to(card, {
        rotation: swingForce,
        x: swingForce * 0.8,
        duration: 0.25,
        ease: 'power1.out',
        onUpdate: () => {
          const cx = gsap.getProperty(card, 'x') || 0;
          const cy = gsap.getProperty(card, 'y') || 0;
          updateStrap(cx, cy);
        },
      });

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        gsap.to(card, {
          rotation: 0,
          x: 0,
          y: 0,
          duration: 0.9,
          ease: 'elastic.out(1, 0.4)',
          onUpdate: () => {
            const cx = gsap.getProperty(card, 'x') || 0;
            const cy = gsap.getProperty(card, 'y') || 0;
            updateStrap(cx, cy);
          },
        });
      }, 120);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // 5. Efek goyang halus saat kursor mouse menyentuh area kartu (Hover Wiggle)
    const handleMouseEnter = () => {
      if (!draggable.isDragging) {
        gsap.to(card, {
          rotation: 3,
          duration: 0.3,
          yoyo: true,
          repeat: 1,
          ease: 'power1.inOut',
          onUpdate: () => {
            const cx = gsap.getProperty(card, 'x') || 0;
            const cy = gsap.getProperty(card, 'y') || 0;
            updateStrap(cx, cy);
          },
        });
      }
    };

    rig.addEventListener('mouseenter', handleMouseEnter);

    // Pembersihan listener saat komponen ditutup/unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
      rig.removeEventListener('mouseenter', handleMouseEnter);
      if (draggable) draggable.kill();
      if (introAnim) introAnim.kill();
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <div className="relative flex justify-center items-start min-h-[520px] w-full perspective-[1000px]">
      {/* Pendaran cahaya ungu/indigo di belakang kartu */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div ref={rigRef} className="relative flex flex-col items-center w-[320px]">
        {/* ================= SVG TALI GANTUNGAN (STRAP) ================= */}
        <svg
          className="absolute -top-[80px] left-1/2 -translate-x-1/2 w-[300px] height-[240px] pointer-events-none z-[1] overflow-visible"
          width="300"
          height="240"
        >
          <defs>
            {/* Gradasi tekstur anyaman nilon tali gelap */}
            <linearGradient id="strapTextureDark" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B0F19" />
              <stop offset="25%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="75%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0B0F19" />
            </linearGradient>
          </defs>

          {/* PATH TALI: memiliki id="strap-curve" agar textPath dan render selalu aktif */}
          <path
            id="strap-curve"
            ref={strapPathRef}
            d="M 150 0 Q 150 77 150 140"
            stroke="url(#strapTextureDark)"
            strokeWidth="26"
            strokeLinecap="round"
            fill="none"
          />

          {/* Teks tercetak di sepanjang tali */}
          <text
            fontFamily="monospace"
            fontSize="8"
            fontWeight="700"
            fill="#CBD5E1"
            letterSpacing="4"
          >
            <textPath href="#strap-curve" startOffset="50%" textAnchor="middle">
              • 3D TECH ID • SULTHAN FARUQ •
            </textPath>
          </text>
        </svg>

        {/* ================= KARTU IDENTITAS FISIK (DRAGGABLE) ================= */}
        <div
          ref={cardRef}
          className="relative z-[2] mt-[130px] cursor-grab active:cursor-grabbing select-none touch-none origin-top will-change-transform"
        >
          {/* Pengait Logam Atas (Metal Clasp Gunmetal) */}
          <div className="flex flex-col items-center -mb-1 relative z-[3]">
            <div className="w-[18px] h-[12px] border-[2.5px] border-slate-600 rounded bg-slate-700 shadow-sm"></div>
            <div className="w-[10px] h-[20px] bg-gradient-to-b from-slate-600 via-slate-700 to-slate-900 rounded-sm -mt-0.5 shadow-md"></div>
          </div>

          {/* Badan Kartu Kaca Gelap (Dark Frosted Glass Badge) */}
          <div className="w-[290px] bg-slate-900/90 backdrop-blur-2xl border border-slate-700/80 rounded-2xl shadow-badge-dark hover:shadow-[0_25px_60px_-12px_rgba(0,0,0,0.9),0_0_35px_rgba(99,102,241,0.35)] hover:border-indigo-500/60 transition-all duration-300 p-6 relative overflow-hidden group">
            {/* Kilau Holografik saat di-hover */}
            <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/5 to-transparent rotate-45 pointer-events-none group-hover:translate-x-full transition-transform duration-1000"></div>

            {/* FOTO PROFIL ASLI PENGGUNA (Portrait Frame Khas ID Card - Link Otomatis Kirim Gmail) */}
            <div className="flex justify-center mb-3.5 relative z-10">
              <a
                href={personalInfo.gmailComposeUrl || `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                target="_blank"
                rel="noopener noreferrer"
                title={`Kirim Email via Gmail ke ${personalInfo.email}`}
                className="relative group/avatar block cursor-pointer"
              >
                {/* Efek pendaran cahaya (glowing aura) di sekeliling foto */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 rounded-2xl blur-sm opacity-60 group-hover/avatar:opacity-100 transition duration-300"></div>
                
                {/* Frame portrait vertikal khas ID Badge agar seluruh tubuh/baju terlihat jelas */}
                <div className="relative w-[138px] h-[165px] rounded-xl overflow-hidden border-2 border-slate-600 bg-slate-950 flex items-center justify-center shadow-inner">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-[center_48%] scale-[1.1] group-hover/avatar:scale-115 transition-transform duration-300"
                    loading="eager"
                  />
                  {/* Overlay tooltip hover: petunjuk klik kirim Gmail */}
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1 text-white p-2 text-center">
                    <span className="text-[11px] font-bold text-cyan-300">Kirim Gmail</span>
                    <span className="text-[9px] text-slate-300 leading-tight">{personalInfo.email}</span>
                  </div>
                </div>
              </a>
            </div>

            {/* Informasi Pengguna Pada Kartu */}
            <div className="text-center relative z-10">
              <h2 className="text-lg font-bold text-white tracking-tight">
                {personalInfo.name}
              </h2>
              <p className="text-xs text-indigo-300/90 font-medium mb-2.5">
              </p>
              <div className="inline-flex items-center gap-1 text-[11px] text-slate-400 bg-slate-800/80 border border-slate-700/80 px-2.5 py-0.5 rounded-full">
                <MapPin size={11} className="text-cyan-400" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Pola Barcode Bawah */}
            <div className="mt-5 pt-3.5 border-t border-dashed border-slate-800 flex flex-col items-center gap-1.5 relative z-10">
              <div className="w-[85%] h-5 barcode-lines-pattern-dark opacity-90 rounded-sm"></div>
              <span className="font-mono text-[9px] tracking-widest text-slate-500 font-semibold">
              </span>
            </div>

            {/* Petunjuk Interaksi Drag */}
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-400 bg-slate-950/60 py-1.5 px-2.5 rounded-md border border-dashed border-slate-800 relative z-10">
              <GripHorizontal size={13} className="text-indigo-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
