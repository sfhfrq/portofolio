import React, { useEffect, useRef, useState } from 'react';

/**
 * ==============================================================================
 * KOMPONEN: ScrollReveal
 * ==============================================================================
 * FUNGSI:
 * Memberikan animasi halus (fade-up / scale-in) pada elemen saat di-scroll
 * ke dalam layar pengguna (viewport).
 * 
 * CARA MENGUBAH / MENGGUNAKAN:
 * Bungkus elemen yang ingin dianimasikan:
 * <ScrollReveal delay={100}>
 *    <Card />
 * </ScrollReveal>
 * - `delay`: jeda waktu muncul dalam milidetik (misal: 100, 200, 300)
 * ==============================================================================
 */
export default function ScrollReveal({ children, delay = 0, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Ketika elemen masuk ke area layar
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1, // Memicu animasi ketika 10% elemen sudah tampak
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const currentTarget = domRef.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      style={{
        transitionDuration: '700ms',
        transitionDelay: `${delay}ms`,
      }}
      className={`transition-all cubic-bezier(0.16, 1, 0.3, 1) transform ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-8 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
