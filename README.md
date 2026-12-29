# Personal Portfolio — Sulthan Faruq Hasan

[![Live Demo](https://img.shields.io/badge/Live_Demo-sfhfrq.github.io%2Fportofolio-6366f1?style=for-the-badge&logo=githubpages&logoColor=white)](https://sfhfrq.github.io/portofolio/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)

Website portofolio pribadi **Sulthan Faruq Hasan** (Software Engineer & Full-Stack Developer). Dibangun menggunakan React, Tailwind CSS, dan GSAP dengan tema gelap bergaya *glassmorphism*, kartu identitas lanyard interaktif berbasis simulasi fisika, filter keahlian, etalase proyek, serta pratinjau sertifikasi resmi.

**Live Website:** [https://sfhfrq.github.io/portofolio/](https://sfhfrq.github.io/portofolio/)

---

## Pratinjau Tampilan

### Hero & Kartu Lanyard 3D Interaktif
Bagian pembuka menampilkan nama, animasi ketik (*typewriter*) peran utama, navigasi *floating glass pill* dengan *scrollspy*, serta kartu ID lanyard yang dapat ditarik dan membal elastis menggunakan `GSAP Draggable`.

![Tampilan Hero & Lanyard 3D](docs/screenshots/hero.png)

### Keahlian & Stack Teknologi
Daftar keahlian tersusun dalam grid responsif dengan tab filter interaktif (`Semua`, `Languages`, `Frontend`, `Backend & Security`, `Database`, dan `Tools`).

![Tampilan Keahlian & Stack Teknologi](docs/screenshots/skills.png)

### Proyek Unggulan
Menampilkan proyek pilihan lengkap dengan bingkai pratinjau bergaya jendela browser, badge status, daftar teknologi, serta tautan langsung ke repositori GitHub.

![Tampilan Proyek Unggulan](docs/screenshots/projects.png)

### Sertifikasi & Lisensi Resmi
Menampilkan sertifikat resmi dengan pratinjau gambar *lightbox* resolusi penuh, tombol salin ID kredensial (*copy to clipboard*), dan tautan unduh berkas PDF asli.

![Tampilan Sertifikasi & Lisensi Resmi](docs/screenshots/certificates.png)

---

## Fitur Utama

- **Floating Glass Navbar & Scrollspy**: Bilah navigasi mengambang yang menyorot bagian halaman aktif secara otomatis, lengkap dengan modal menu responsif pada layar seluler.
- **Kartu Lanyard Interaktif (GSAP Physics)**: Kartu identitas dengan tali kurva Bezier SVG dinamis yang bisa ditarik via mouse atau sentuhan, membal elastis saat dilepas, dan berayun ringan mengikuti arah gulir halaman.
- **Animasi Typewriter & Scroll Reveal**: Rotasi peran otomatis di bagian Hero dan transisi kemunculan elemen yang halus saat halaman digulir.
- **Filter Keahlian Dinamis**: Penyaringan 16 kompetensi teknis ke dalam 6 kategori secara instan di sisi klien.
- **Pratinjau & Unduh Sertifikat**: Modal *lightbox* untuk memperbesar tampilan sertifikat, salin `Credential ID` satu klik, dan akses langsung berkas PDF.
- **Data Terpusat**: Seluruh biodata, proyek, keahlian, dan sertifikat dikelola lewat satu berkas (`src/data/portfolioData.js`).
- **Deploy Otomatis via GitHub Actions**: Setiap *push* ke branch `main` langsung membangun bundle produksi Vite dan menayangkannya ke GitHub Pages.

---

## Stack Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Library UI | React 18 (`react`, `react-dom`) |
| Build Tool | Vite 5 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Animasi & Fisika | GSAP 3 (`gsap`, `gsap/Draggable`) |
| Ikon | Lucide React (`lucide-react`) |
| Tipografi | Plus Jakarta Sans & JetBrains Mono (Google Fonts) |
| Hosting & CI/CD | GitHub Pages + GitHub Actions |

---

## Struktur Proyek

```text
portofolio/
├── .github/
│   └── workflows/
│       └── deploy.yml             # Pipeline CI/CD build & deploy ke GitHub Pages
├── docs/
│   └── screenshots/               # Tangkapan layar tampilan website untuk README
├── public/
│   ├── certificate-gemini.pdf     # Berkas PDF sertifikat resmi
│   ├── certificate-gemini.png     # Pratinjau gambar sertifikat
│   └── profile.png                # Foto profil pada kartu lanyard
├── src/
│   ├── components/
│   │   ├── About.jsx              # 4 pilar latar belakang & pendidikan
│   │   ├── Certificates.jsx       # Daftar sertifikasi, lightbox, & unduh PDF
│   │   ├── Contact.jsx            # Tautan kontak GitHub & email
│   │   ├── Footer.jsx             # Footer dengan tahun hak cipta otomatis
│   │   ├── Hero.jsx               # Bagian pembuka & efek typewriter
│   │   ├── LanyardCard.jsx        # Kartu lanyard interaktif berbasis GSAP & SVG
│   │   ├── Navbar.jsx             # Navigasi floating glass & scrollspy
│   │   ├── Projects.jsx           # Etalase proyek unggulan
│   │   ├── ScrollReveal.jsx       # Utilitas animasi kemunculan elemen saat scroll
│   │   └── Skills.jsx             # Grid keahlian & filter kategori
│   ├── data/
│   │   └── portfolioData.js       # Sumber data terpusat seluruh konten portofolio
│   ├── App.jsx                    # Komponen root yang menyusun semua section
│   ├── index.css                  # Konfigurasi Tailwind & utilitas gaya kustom
│   └── main.jsx                   # Titik masuk aplikasi React
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Menjalankan Secara Lokal

### Prasyarat

- **Node.js** versi `18.x` atau lebih baru (disarankan `20.x`)
- **npm** (terpasang otomatis bersama Node.js)

### Langkah Instalasi

1. **Kloning repositori**
   ```bash
   git clone https://github.com/sfhfrq/portofolio.git
   cd portofolio
   ```

2. **Pasang dependensi**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Aplikasi dapat diakses melalui `http://localhost:3000`.

### Perintah Build & Pratinjau Produksi

```bash
# Membangun bundle produksi ke folder dist/
npm run build

# Melihat pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Kustomisasi Konten

Untuk memperbarui biodata, daftar keahlian, proyek, atau sertifikat tanpa mengubah kode komponen:

1. Buka berkas `src/data/portfolioData.js`.
2. Sesuaikan objek `personalInfo`, `aboutData`, `skillsData`, `projectsData`, dan `certificatesData`.
3. Jika mengganti foto profil atau berkas sertifikat, simpan berkas baru di folder `public/` lalu sesuaikan nama berkasnya pada `src/data/portfolioData.js`.

---

## Deployment

Repositori ini menggunakan **GitHub Actions** (`.github/workflows/deploy.yml`) untuk menerbitkan hasil build Vite ke **GitHub Pages** secara otomatis setiap kali ada pembaruan di branch `main`:

1. Workflow memasang dependensi (`npm ci`) dan menjalankan `npm run build`.
2. Folder `dist/` diunggah sebagai artefak GitHub Pages.
3. Situs langsung diperbarui di [https://sfhfrq.github.io/portofolio/](https://sfhfrq.github.io/portofolio/).

---

## Kontak

- **GitHub:** [github.com/sfhfrq](https://github.com/sfhfrq)
- **Email:** [sulthanfaruk106@gmail.com](mailto:sulthanfaruk106@gmail.com)
