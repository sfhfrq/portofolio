/**
 * ==============================================================================
 * KONFIGURASI TAILWIND CSS: tailwind.config.js
 * ==============================================================================
 * Mengatur tema, font kustom, warna, bayangan bercahaya (glow shadows),
 * dan animasi kustom untuk portofolio.
 * ==============================================================================
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#030712', // Hitam pekat kanvas utama
          900: '#0B0F19', // Latar kartu glassmorphism
          850: '#111827',
          800: '#1E293B', // Warna border default
          700: '#334155', // Warna border hover
        }
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace"
        ]
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(99, 102, 241, 0.25)',
        'glow-md': '0 0 30px rgba(99, 102, 241, 0.35)',
        'glow-cyan': '0 0 25px rgba(6, 182, 212, 0.3)',
        'card-dark': '0 8px 30px rgba(0, 0, 0, 0.45)',
        'badge-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(99, 102, 241, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
