/**
 * ==============================================================================
 * PORTFOLIO DATA (DATA PUSAT PORTOFOLIO)
 * ==============================================================================
 * File ini berisi seluruh teks, biodata, keahlian, proyek, dan sertifikat Anda.
 * 
 * CARA MENGUBAH:
 * - Ubah teks di dalam tanda kutip ("...") sesuai dengan data Anda.
 * - Untuk menambah skill, proyek, atau sertifikat baru, Anda cukup menambah blok objek {} baru.
 * - Foto profil diatur di `profileImage: "/profile.png"` (tersimpan di folder public/profile.png).
 * ==============================================================================
 */

// 1. DATA BIODATA UTAMA & PROFIL
export const personalInfo = {
  name: "Sulthan Faruq Hasan",
  logoText: "SlthnFrq",
  status: "Available for Opportunities • Bandung, ID",
  // Role/Pekerjaan yang akan berputar otomatis di animasi mesin tik (typewriter)
  roles: [
    "Full Stack Developer",
    "Software Engineer",
    "Backend Specialist"
  ],
  bio: "Berfokus pada rekayasa aplikasi web yang aman, modular, dan berkinerja tinggi. Memiliki fondasi kuat dalam arsitektur backend, autentikasi terotorisasi (RBAC & JWT), perancangan REST API, serta antarmuka frontend yang responsif.",
  githubUsername: "sfhfrq",
  githubUrl: "https://github.com/sfhfrq",
  email: "sulthanfaruk106@gmail.com",
  gmailComposeUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=sulthanfaruk106@gmail.com",
  location: "Bandung, Indonesia",
  subLocation: "Bandung, Jawa Barat",
  
  // Teks dan info pada kartu Lanyard 3D
  cardBarcodeCode: "SFH-DRAG-ME-ANYWHERE",
  badgeTitle: "Software Engineer & Full Stack Web Developer",
  profileImage: `${import.meta.env.BASE_URL}profile.png`, // Lokasi foto profil di folder public/profile.png
};

// 2. DATA PENGALAMAN & LATAR BELAKANG (ABOUT ME)
export const aboutData = [
  {
    id: "education",
    icon: "GraduationCap",
    title: "Education",
    subtitle: "Universitas Komputer Indonesia (UNIKOM)",
    text: "Fokus mendalami keilmuan rekayasa perangkat lunak, struktur data, algoritma komputasi, serta arsitektur basis data relasional."
  },
  {
    id: "backend",
    icon: "Server",
    title: "Backend & Architecture",
    text: "Fokus merancang arsitektur backend yang tangguh menggunakan Node.js dan Express. Berpengalaman menerapkan mekanisme JWT Authentication, Role-Based Access Control (RBAC), middleware validasi, dan manajemen transaksi database MySQL."
  },
  {
    id: "frontend",
    icon: "Layout",
    title: "Frontend & User Experience",
    text: "Membangun antarmuka yang tidak hanya indah secara visual, tetapi juga cepat, aksesibel, dan responsif di berbagai perangkat. Memanfaatkan HTML5 semantik, CSS modern, serta ekosistem komponen React."
  },
  {
    id: "engineering",
    icon: "Cpu",
    title: "Continuous Engineering",
    text: "Mendalami multi-bahasa pemrograman seperti JavaScript, Java, Python, dan PHP untuk memperluas pola pikir komputasi. Disiplin menggunakan version control Git dan pengujian endpoint terstruktur via Postman."
  }
];

// 3. KATEGORI TAB FILTER KEAHLIAN (SKILLS)
export const skillCategories = [
  { id: "all", label: "Semua" },
  { id: "language", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Security" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools" },
];

// 4. DAFTAR KEAHLIAN (SKILLS)
export const skillsData = [
  {
    name: "JavaScript",
    tag: "Language",
    category: "language",
    desc: "Pengembangan full-stack modern, asynchronous programming, dan manipulasi DOM."
  },
  {
    name: "Java",
    tag: "Language",
    category: "language",
    desc: "Pemrograman berorientasi objek (OOP), data structures, dan arsitektur aplikasi."
  },
  {
    name: "Python",
    tag: "Language",
    category: "language",
    desc: "Scripting, otomatisasi tugas, dan pemecahan masalah algoritma komputasi."
  },
  {
    name: "PHP",
    tag: "Language",
    category: "language",
    desc: "Pengembangan server-side web dinamis dan pemrosesan data formulir."
  },
  {
    name: "HTML5 & CSS3",
    tag: "Frontend",
    category: "frontend",
    desc: "Markup semantik, CSS Grid/Flexbox modern, responsivitas, dan aksesibilitas."
  },
  {
    name: "React",
    tag: "Frontend",
    category: "frontend",
    desc: "Komponen modular, state management terpusat, dan integrasi API dinamis."
  },
  {
    name: "Tailwind CSS",
    tag: "Frontend",
    category: "frontend",
    desc: "Utility-first CSS framework untuk perancangan UI modern yang cepat dan konsisten."
  },
  {
    name: "Node.js & Express",
    tag: "Backend",
    category: "backend",
    desc: "Pembangunan server event-driven, arsitektur RESTful API, dan modular routing."
  },
  {
    name: "JWT Authentication",
    tag: "Security",
    category: "backend",
    desc: "Implementasi token stateless (sign, verify, refresh) untuk sesi otentikasi aman."
  },
  {
    name: "RBAC & Middleware",
    tag: "Backend",
    category: "backend",
    desc: "Role-Based Access Control untuk otorisasi hak akses user dan middleware validasi."
  },
  {
    name: "CRUD Architecture",
    tag: "Backend",
    category: "backend",
    desc: "Pola operasi data terstandarisasi dengan error-handling dan validasi parameter ketat."
  },
  {
    name: "MySQL",
    tag: "Database",
    category: "database",
    desc: "Perancangan skema relasional, normalisasi tabel, indexing, dan transaksi terstruktur."
  },
  {
    name: "Git & GitHub",
    tag: "Tools",
    category: "tools",
    desc: "Version control, alur kolaborasi branch, commit messages rapi, dan repositori remote."
  },
  {
    name: "Postman",
    tag: "Tools",
    category: "tools",
    desc: "Pengujian endpoint REST API, inspeksi payload JSON, dan dokumentasi request."
  },
  {
    name: "VS Code & NetBeans",
    tag: "Tools",
    category: "tools",
    desc: "IDE primer untuk efisiensi debugging, linting, serta kompilasi Java dan Web."
  },
  {
    name: "Hermes DeepSeek",
    tag: "AI Workflow",
    category: "tools",
    desc: "Pemanfaatan model reasoning AI untuk akselerasi debugging, refactoring, dan riset teknis."
  }
];

// 5. DAFTAR PROYEK UNGGULAN (PROJECTS)
export const projectsData = [
  {
    id: "business-manager",
    title: "App Pengelola Bisnis",
    category: "Full-stack Web Application",
    status: "Production Ready",
    urlPreview: "business-manager-core.app",
    description: "Sistem terintegrasi untuk pengelolaan operasional bisnis modern. Dilengkapi dengan manajemen autentikasi aman via JWT, hierarki izin pengguna bertingkat (Role-Based Access Control), pencatatan alur transaksi keuangan, serta RESTful API yang terhubung dengan database MySQL.",
    techStack: ["Node.js", "Express", "MySQL", "JWT Auth", "RBAC", "REST API"],
    repoUrl: "https://github.com/sfhfrq/app-pengelola-bisnis",
    demoUrl: "#projects",
    mockupType: "complex"
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio Website",
    category: "Web Architecture & UI",
    status: "Live",
    urlPreview: "slthnfrq.dev",
    description: "Website portofolio berorientasi performa tinggi yang dibangun dengan prinsip Clean White Editorial UI. Memanfaatkan React, Tailwind CSS, dan animasi interaktif untuk menyajikan pengalaman browsing 60fps yang ringan, modern, dan responsif.",
    techStack: ["React", "Tailwind CSS", "GSAP Physics", "Responsive UI"],
    repoUrl: "https://github.com/sfhfrq/portofolio",
    demoUrl: "#home",
    mockupType: "simple"
  }
];

// 6. DAFTAR SERTIFIKAT & LISENSI RESMI (CERTIFICATES)
export const certificatesData = [
  {
    id: "cert-gemini-edu",
    title: "Siswa Tersertifikasi Gemini",
    issuer: "Google for Education",
    category: "Universitas",
    date: "2026 - 2029",
    issuedDate: "10/10/2026",
    validUntil: "10/10/2029",
    credentialId: "GOOGLE-GEMINI-EDU-2026",
    verifyUrl: `${import.meta.env.BASE_URL}certificate-gemini.pdf`,
    image: `${import.meta.env.BASE_URL}certificate-gemini.png`,
    pdfUrl: `${import.meta.env.BASE_URL}certificate-gemini.pdf`,
    skills: ["Google Gemini AI", "Google for Education", "Generative AI", "Prompt Engineering"],
    description: "Kualifikasi resmi yang diberikan oleh Google for Education kepada Sulthan Faruq Hasan karena telah menunjukkan pengetahuan, keterampilan, dan kompetensi dasar yang diperlukan untuk menggunakan AI Google di lingkungan pendidikan."
  }
];
