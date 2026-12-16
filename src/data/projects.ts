export type ProjectGroupId =
  | "own_products"
  | "office"
  | "personal_rd"
  | "freelance";

export type CompanyId =
  | "hillir"
  | "ids"
  | "revorma"
  | "anggada"
  | "wlb"
  | "cyber_blitz"
  | "inrelt";

export type PersonalSubgroupId = "ai_tooling" | "apps_ml" | "legacy_learning";

export type PrivacyLevel =
  | "public_product"
  | "public_repo"
  | "nda_summary"
  | "legacy_safe";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  group: ProjectGroupId;
  companyId?: CompanyId;
  personalSubgroup?: PersonalSubgroupId;
  tier: "featured" | "standard";
  privacy: PrivacyLevel;
  year: string;
  role: LocalizedText;
  summary: LocalizedText;
  architectureNote: LocalizedText;
  stack: string[];
  images: string[];
  publicUrl?: string;
  publicUrlLabel?: LocalizedText;
}

export interface GroupMeta {
  id: ProjectGroupId;
  label: LocalizedText;
  description: LocalizedText;
}

export interface CompanyMeta {
  id: CompanyId;
  name: string;
  period: string;
  role: LocalizedText;
}

export const projectGroups: GroupMeta[] = [
  {
    id: "own_products",
    label: { en: "Own Products (Saffteen)", id: "Produk Sendiri (Saffteen)" },
    description: {
      en: "Self-built desktop, web, and educational apps shipped end-to-end under Saffteen Studio.",
      id: "Produk digital desktop, web, dan aplikasi edukasi yang dibangun serta dirilis mandiri di bawah Saffteen Studio.",
    },
  },
  {
    id: "office",
    label: { en: "Office Work", id: "Kerjaan Kantor" },
    description: {
      en: "Production platforms built across 7 employers, strictly sub-grouped by company and summarized safely.",
      id: "Sistem produksi dari 7 tempat kerja, dikelompokkan rapi per perusahaan tanpa membuka tautan privat atau data sensitif.",
    },
  },
  {
    id: "personal_rd",
    label: { en: "Personal R&D & AI", id: "Personal R&D & AI" },
    description: {
      en: "Open-source tools, autonomous AI agents, MCP servers, machine-learning experiments, and early archives.",
      id: "Alat open-source, agen AI otonom, server MCP, eksperimen machine learning, serta arsip eksplorasi pribadi.",
    },
  },
  {
    id: "freelance",
    label: { en: "Freelance & Client", id: "Freelance & Klien" },
    description: {
      en: "Custom websites, foundation portals, e-commerce platforms, and digital invitation systems.",
      id: "Website yayasan, platform e-commerce, profil bisnis, serta sistem undangan digital kustom.",
    },
  },
];

export const companyDirectory: CompanyMeta[] = [
  {
    id: "hillir",
    name: "Hillir Digital",
    period: "Apr 2026 - Present",
    role: { en: "Full-Stack Developer (Remote)", id: "Full-Stack Developer (Remote)" },
  },
  {
    id: "ids",
    name: "PT. Inovasi Dinamika Solusi",
    period: "Mar 2024 - Apr 2026",
    role: { en: "Full-Stack Developer", id: "Full-Stack Developer" },
  },
  {
    id: "revorma",
    name: "PT. Revorma",
    period: "Sep 2023 - Feb 2024",
    role: { en: "Fullstack JavaScript (Next.js)", id: "Fullstack JavaScript (Next.js)" },
  },
  {
    id: "anggada",
    name: "PT. Anggada Duta Wisesa",
    period: "Sep 2022 - Jul 2023",
    role: { en: "Frontend JavaScript (Next.js)", id: "Frontend JavaScript (Next.js)" },
  },
  {
    id: "wlb",
    name: "Work Life & Beyond",
    period: "Jan 2020 - Aug 2022",
    role: { en: "Frontend JavaScript (React.js)", id: "Frontend JavaScript (React.js)" },
  },
  {
    id: "cyber_blitz",
    name: "Cyber Blitz Nusantara",
    period: "Jan 2018 - Jun 2020",
    role: { en: "Fullstack PHP, Support Engineer", id: "Fullstack PHP, Support Engineer" },
  },
  {
    id: "inrelt",
    name: "PT. Inrelt",
    period: "Jan 2017 - Dec 2017",
    role: { en: "Fullstack PHP, Support Engineer", id: "Fullstack PHP, Support Engineer" },
  },
];

export const projectsData: ProjectItem[] = [
  // =========================================================================
  // 1. OWN PRODUCTS (SAFFTEEN STUDIO)
  // =========================================================================
  {
    id: "creator-studio",
    title: "Creator Studio v2 (Affiliate Studio)",
    group: "own_products",
    tier: "featured",
    privacy: "public_product",
    year: "2026",
    role: { en: "Founder & Sole Architect", id: "Founder & Arsitek Utama" },
    summary: {
      en: "Cross-platform desktop AI video studio (Windows, macOS, Linux) featuring long-form Video Clipper with auto-reframe, Topic-to-Video with Gemini TTS, MP3-to-Video, and 1-click Buffer multi-platform scheduling.",
      id: "Aplikasi desktop lintas OS untuk kreator & affiliate: Video Clipper otomatis dengan auto-reframe 9:16, Topik ke Video dengan narasi Gemini TTS, MP3 ke Video, dan penjadwalan Buffer otomatis.",
    },
    architectureNote: {
      en: "Built on Electron + Next.js with local FFmpeg/OpenCV pipelines, downloadable runtime payloads, Ed25519 offline licensing, and automated multi-OS release QA.",
      id: "Dibangun dengan Electron + Next.js, pipeline lokal FFmpeg/OpenCV, payload runtime terpisah, lisensi offline Ed25519, serta build release multi-OS.",
    },
    stack: ["Electron", "Next.js", "TypeScript", "FFmpeg", "Gemini API", "Python"],
    images: [
      "/images/saffteen/creator-studio-dashboard.png",
      "/images/saffteen/creator-studio-clipper.png",
      "/images/saffteen/creator-studio-editor.png",
      "/images/saffteen/creator-studio-topic.png",
    ],
    publicUrl: "https://github.com/hadimiftahulf/saffteen-releases",
    publicUrlLabel: { en: "Release Assets", id: "Aset Rilis" },
  },
  {
    id: "saffteen-product-hub",
    title: "Saffteen Product Hub",
    group: "own_products",
    tier: "featured",
    privacy: "public_product",
    year: "2026",
    role: { en: "Founder & Full-Stack Engineer", id: "Founder & Full-Stack Engineer" },
    summary: {
      en: "Centralized product operating platform featuring a Go backend API, admin console, automated landing page studio, Ed25519 device licensing, media bank, and an integrated MCP server.",
      id: "Pusat manajemen produk digital dengan backend Go API, dashboard admin, Landing Page Studio, lisensi perangkat Ed25519, bank media, dan server MCP terintegrasi.",
    },
    architectureNote: {
      en: "Single Go control plane serving product metadata, release QA gate audits, bundle pricing, and landing page publishing across multiple digital brands.",
      id: "Control plane Go tunggal untuk mengelola katalog produk, audit QA rilis, paket bundling, dan publikasi landing page multi-brand.",
    },
    stack: ["Go", "PostgreSQL", "TypeScript", "Ed25519", "MCP Server", "REST API"],
    images: [],
    publicUrl: "https://saffteen.web.id",
    publicUrlLabel: { en: "Visit Hub", id: "Kunjungi Hub" },
  },
  {
    id: "petualangan-mengaji",
    title: "Petualangan Mengaji",
    group: "own_products",
    tier: "featured",
    privacy: "public_product",
    year: "2026",
    role: { en: "Creator & Flutter/Flame Engineer", id: "Kreator & Engineer Flutter/Flame" },
    summary: {
      en: "Ad-free 2.5D Islamic literacy app guiding children from Hijaiyah letters and Iqro rules to Juz Amma, featuring Qari voice mirroring (62 Al-Husary recordings), RTL calligraphy tracing, and a parent ngaji dashboard.",
      id: "Aplikasi edukasi mengaji 2.5D bebas iklan dari huruf Hijaiyah & Iqro hingga Juz Amma, dilengkapi Cermin Suara Qari (62 rekaman Al-Husary), jejak kaligrafi RTL, dan dasbor orang tua.",
    },
    architectureNote: {
      en: "Ships as universal dual-ABI Android APK, Windows, macOS, and interactive web demo with 30-day offline Ed25519 verification.",
      id: "Dirilis dalam format Android APK universal, Windows, macOS, dan demo web interaktif dengan validasi offline 30 hari.",
    },
    stack: ["Flutter", "Dart", "Flame", "Ed25519", "Offline Audio"],
    images: [
      "/images/saffteen/petualangan-mengaji-title.jpg",
      "/images/saffteen/petualangan-mengaji-map.jpg",
    ],
    publicUrl: "https://saffteen.web.id/coba-mengaji/",
    publicUrlLabel: { en: "Try Web Demo", id: "Coba Demo Web" },
  },
  {
    id: "petualangan-membaca",
    title: "Petualangan Membaca",
    group: "own_products",
    tier: "featured",
    privacy: "public_product",
    year: "2026",
    role: { en: "Creator & Flutter/Flame Engineer", id: "Kreator & Engineer Flutter/Flame" },
    summary: {
      en: "6-world Indonesian reading adventure built around structured phonics and anti-picture-guessing literacy, bundling 563 studio voice assets, 12 mini storybooks, and offline speech-reading practice.",
      id: "Game literasi Bahasa Indonesia 6 dunia dengan metode anti-tebak gambar, mencakup 563 aset suara studio, 12 buku cerita mini, dan latihan baca bersuara secara offline.",
    },
    architectureNote: {
      en: "Offline voice activity detection + device id-ID speech engine paired with multi-platform responsive layouts for Android, macOS, and Windows.",
      id: "Deteksi suara offline + pengenalan wicara Bahasa Indonesia dengan tata letak responsif untuk Android, macOS, dan Windows.",
    },
    stack: ["Flutter", "Dart", "Flame", "Speech Engine", "Android / Desktop"],
    images: [
      "/images/saffteen/petualangan-membaca-map.jpg",
      "/images/saffteen/petualangan-membaca-storybook.png",
    ],
  },
  {
    id: "petualangan-pintar",
    title: "Petualangan Pintar: Logika & Angka",
    group: "own_products",
    tier: "featured",
    privacy: "public_product",
    year: "2026",
    role: { en: "Creator & Full-Stack Engineer", id: "Kreator & Full-Stack Engineer" },
    summary: {
      en: "2.5D isometric preschool & kindergarten learning game spanning 6 thematic worlds, 127 character voice narrations, a 2.5D garden creative sandbox, and companion web storefront.",
      id: "Game edukasi isometrik 2.5D untuk anak Pra-TK & TK dengan 6 dunia tematik, 127 narasi suara karakter, mode kreatif Hias Taman, serta portal web pendukung.",
    },
    architectureNote: {
      en: "Combines Flutter 2.5D game engine on mobile/desktop with a TypeScript/Next.js web companion connected to Saffteen Product Hub.",
      id: "Menggabungkan mesin game 2.5D Flutter di mobile/desktop dengan portal web TypeScript/Next.js yang terhubung ke Saffteen Product Hub.",
    },
    stack: ["Flutter", "Dart", "Next.js", "TypeScript", "Supabase"],
    images: [
      "/images/saffteen/petualangan-pintar-title.jpg",
      "/images/saffteen/petualangan-pintar-map.jpg",
      "/images/saffteen/petualangan-pintar-hutan.jpg",
    ],
  },
  {
    id: "petualangan-kecil",
    title: "Petualangan Kecil",
    group: "own_products",
    tier: "standard",
    privacy: "public_product",
    year: "2026",
    role: { en: "Creator & Flutter/Flame Engineer", id: "Kreator & Engineer Flutter/Flame" },
    summary: {
      en: "Early-childhood interactive learning suite for ages 2-6 offering 8 themed worlds and 30 Flame 2D mini-games running fully offline across Android, Windows, and macOS.",
      id: "Aplikasi belajar interaktif anak usia 2-6 tahun dengan 8 dunia dan 30 mini-game Flame 2D yang berjalan offline di Android, Windows, dan macOS.",
    },
    architectureNote: {
      en: "Lightweight 2D Flame game architecture integrated with Saffteen offline license activation.",
      id: "Arsitektur mini-game Flame 2D ringan yang terintegrasi dengan sistem aktivasi lisensi offline Saffteen.",
    },
    stack: ["Flutter", "Flame 2D", "Dart", "Offline Licensing"],
    images: [],
  },

  // =========================================================================
  // 2. OFFICE WORK - HILLIR DIGITAL (APR 2026 - PRESENT)
  // =========================================================================
  {
    id: "hillir-verix",
    title: "Verix Operations Dashboard",
    group: "office",
    companyId: "hillir",
    tier: "featured",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Sole Full-Stack Developer", id: "Sole Full-Stack Developer" },
    summary: {
      en: "Core operations dashboard empowering Hillir performance teams to monitor ad campaign metrics, diagnose client performance, and coordinate operational workflows.",
      id: "Dashboard operasional utama bagi tim Hillir untuk memantau performa iklan, menganalisis metrik klien, dan mengoordinasikan pekerjaan operasional.",
    },
    architectureNote: {
      en: "Fullstack Next.js frontend and NestJS backend built end-to-end from design specs to production deployment.",
      id: "Arsitektur Next.js (frontend) dan NestJS (backend) yang dibangun end-to-end dari desain hingga rilis produksi.",
    },
    stack: ["Next.js", "NestJS", "TypeScript", "Tailwind CSS"],
    images: [
      "/images/hillir/verix-workflows.jpg",
      "/images/hillir/verix-task-board.jpg",
    ],
  },
  {
    id: "hillir-trackie",
    title: "Trackie (Agentic Project Management & MCP)",
    group: "office",
    companyId: "hillir",
    tier: "featured",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Full-Stack & Go Developer", id: "Full-Stack & Go Developer" },
    summary: {
      en: "Internal project management platform with Go backend, dynamic AI workflow automation (Bot-PM), release tracking, and an official MCP server enabling AI coding tools to read and update tasks.",
      id: "Platform manajemen proyek dengan backend Go, otomasi alur kerja AI dinamis, pelacakan rilis, serta server MCP resmi agar agen AI dapat membaca dan mengelola tugas.",
    },
    architectureNote: {
      en: "Spans Next.js web frontend, NestJS/Go API services, release log repo, and TypeScript MCP bridge.",
      id: "Mencakup frontend Next.js, layanan API NestJS/Go, manajemen rilis, dan server MCP berbasis TypeScript.",
    },
    stack: ["Next.js", "Go", "NestJS", "TypeScript", "MCP"],
    images: [
      "/images/hillir/trackie-home.jpg",
      "/images/hillir/trackie-kanban.jpg",
      "/images/hillir/trackie-hillchart.jpg",
    ],
  },
  {
    id: "hillir-walkie",
    title: "Walkie Virtual Office & Activity Service",
    group: "office",
    companyId: "hillir",
    tier: "featured",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Full-Stack & Infra Developer", id: "Full-Stack & Infra Developer" },
    summary: {
      en: "Customized WorkAdventure virtual office platform with bespoke UI overlay, branding, local/prod deployment stack, and an accompanying Active Hours analytics service for remote team presence.",
      id: "Kantor virtual WorkAdventure kustom dengan overlay UI khusus, konfigurasi deployment, serta layanan analitik jam aktif dan waktu diskusi tim remote.",
    },
    architectureNote: {
      en: "Python-driven deployment and activity telemetry microservice paired with WorkAdventure spatial rooms and admin reporting.",
      id: "Microservice Python untuk telemetri aktivitas & deployment yang dipadukan dengan ruang virtual WorkAdventure serta dasbor admin.",
    },
    stack: ["Python", "WorkAdventure", "Docker", "REST API"],
    images: [],
  },
  {
    id: "hillir-creative-studio",
    title: "Hillir Carousel & Static Image (Ad Studio)",
    group: "office",
    companyId: "hillir",
    tier: "standard",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Sole Full-Stack Developer", id: "Sole Full-Stack Developer" },
    summary: {
      en: "Pair of AI-assisted internal production suites: Carousel (automated carousel editor/generator from client data) and Static Image / Ad Studio (automated ad image production).",
      id: "Dua aplikasi produksi konten berbasis AI: Carousel (generator/editor carousel otomatis dari data klien) dan Static Image / Ad Studio untuk kebutuhan produksi visual iklan.",
    },
    architectureNote: {
      en: "Next.js interactive canvas/editor web apps backed by NestJS OAuth and asset-generation APIs.",
      id: "Aplikasi web editor Next.js yang terhubung dengan layanan API NestJS dan OAuth internal.",
    },
    stack: ["Next.js", "NestJS", "TypeScript", "OAuth", "AI Generation"],
    images: [
      "/images/hillir/carousel-editor.jpg",
      "/images/hillir/adstudio-editor.jpg",
    ],
  },
  {
    id: "hillir-mos-culture-notes",
    title: "MOS Data Hub, Culture & Notes",
    group: "office",
    companyId: "hillir",
    tier: "standard",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Full-Stack Developer", id: "Full-Stack Developer" },
    summary: {
      en: "Suite of internal Hillir products listed in production: MOS Data Hub (centralized data integration), Culture (new employee onboarding portal), and Notes (meeting transcription & summary workspace).",
      id: "Rangkaian produk internal Hillir: MOS Data Hub (pusat integrasi data), Culture (portal onboarding karyawan baru), dan Notes (aplikasi catatan rapat mirip tl;dv).",
    },
    architectureNote: {
      en: "Built with unified Next.js and NestJS patterns across shared internal services and team collaboration modules.",
      id: "Dibangun dengan pola terpadu Next.js dan NestJS di atas layanan internal bersama.",
    },
    stack: ["Next.js", "NestJS", "TypeScript", "Tailwind CSS"],
    images: ["/images/hillir/culture-changelog.jpg"],
  },
  {
    id: "hillir-ops-ai-suite",
    title: "Hillir Ops, Diagnostics & Base Platforms",
    group: "office",
    companyId: "hillir",
    tier: "standard",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Full-Stack & Platform Engineer", id: "Full-Stack & Platform Engineer" },
    summary: {
      en: "Internal engineering & ops ecosystem including Hillir AI (Go), Bottleneck Tracker (ad diagnostics), WLA (workload analysis), Super Pitching, Server Monitor (Go/Next.js), Hillir Gate integration, Agent Skill Framework, and Next.js/Go/Flutter base templates.",
      id: "Ekosistem tools ops & fondasi engineering: Hillir AI (Go), Bottleneck Tracker (diagnosa iklan), WLA (analisis beban kerja), Super Pitching, Server Monitor, integrasi Gate, Agent Skill Framework, serta base template Next.js/Go/Flutter.",
    },
    architectureNote: {
      en: "Standardized multi-stack templates and internal operational micro-apps speeding up internal product delivery.",
      id: "Template standar multi-stack dan aplikasi mikro operasional untuk mempercepat pengiriman produk internal.",
    },
    stack: ["Go", "Next.js", "TypeScript", "Dart (Flutter)", "Shell"],
    images: ["/images/hillir/bottleneck-onboarding.jpg"],
  },

  // =========================================================================
  // 2. OFFICE WORK - PT. INOVASI DINAMIKA SOLUSI (MAR 2024 - APR 2026)
  // =========================================================================
  {
    id: "ids-tekmira-silapi",
    title: "Tekmira Silapi Platform & Modules",
    group: "office",
    companyId: "ids",
    tier: "featured",
    privacy: "nda_summary",
    year: "2024 - 2026",
    role: { en: "Lead Frontend / Full-Stack Developer", id: "Lead Frontend / Full-Stack Developer" },
    summary: {
      en: "Flagship enterprise web application for Tekmira Silapi encompassing core dashboard, laboratory module, and working schedule module (1,850+ authored commits).",
      id: "Aplikasi web enterprise utama untuk Tekmira Silapi mencakup dashboard inti, modul laboratorium, dan modul jadwal kerja (1.850+ commit kontribusi).",
    },
    architectureNote: {
      en: "Architected using Laravel, Vue.js, UIkit, and MySQL with strict Atomic Design component hierarchies for rapid multi-module reuse.",
      id: "Dirancang menggunakan Laravel, Vue.js, UIkit, dan MySQL dengan struktur Atomic Design agar komponen mudah digunakan ulang lintas modul.",
    },
    stack: ["Vue.js", "Laravel", "UIkit", "MySQL", "Atomic Design"],
    images: [],
  },
  {
    id: "ids-odoo-addons",
    title: "Odoo Add-ons (CVSA & KMCL) + JWT APIs",
    group: "office",
    companyId: "ids",
    tier: "standard",
    privacy: "nda_summary",
    year: "2024 - 2025",
    role: { en: "Full-Stack & Odoo Developer", id: "Full-Stack & Odoo Developer" },
    summary: {
      en: "Custom Python add-ons on Odoo for enterprise clients CVSA and KMCL focused on Role-Based Access Control (RBAC), project management workflows, and JWT-authenticated web services.",
      id: "Pengembangan add-on Odoo berbahasa Python untuk klien CVSA dan KMCL dengan fokus pada kontrol akses RBAC, manajemen proyek, serta web service berautentikasi JWT.",
    },
    architectureNote: {
      en: "Extended core Odoo models and security rules in Python paired with stateless JWT API endpoints.",
      id: "Ekstensi model dan aturan keamanan Odoo di Python yang dipadukan dengan endpoint API JWT.",
    },
    stack: ["Python", "Odoo", "RBAC", "JWT", "PostgreSQL"],
    images: [],
  },
  {
    id: "ids-hr-dashboard",
    title: "Enterprise HR Management Dashboard",
    group: "office",
    companyId: "ids",
    tier: "standard",
    privacy: "nda_summary",
    year: "2024 - 2026",
    role: { en: "Full-Stack & Go Developer", id: "Full-Stack & Go Developer" },
    summary: {
      en: "Multi-module human resource platform (510+ commits) supporting organizational data, attendance, and employee management workflows with a Go service layer.",
      id: "Platform manajemen SDM multi-modul (510+ commit kontribusi) untuk pengelolaan data organisasi, absensi, dan kepegawaian dengan layanan backend Go.",
    },
    architectureNote: {
      en: "Collaborative Go backend services and structured relational schemas documented via SQL/ERD workflows.",
      id: "Kolaborasi pengembangan backend Go dan perancangan skema relasional yang terdokumentasi rapi.",
    },
    stack: ["Go", "PostgreSQL", "PL/pgSQL", "REST API"],
    images: [],
  },
  {
    id: "ids-undss-pdms",
    title: "UNDSS PDMS v2 & Client Systems",
    group: "office",
    companyId: "ids",
    tier: "standard",
    privacy: "nda_summary",
    year: "2024 - 2026",
    role: { en: "Full-Stack Developer", id: "Full-Stack Developer" },
    summary: {
      en: "Delivered and maintained UNDSS PDMS v2 dashboard alongside IDS ERP, FOLUR FIMS dashboard, Pemuda Hijrah web platform, TICMI CRM dashboard, Telkom Building dashboard, and Alakad v2.",
      id: "Mengembangkan dan memelihara dashboard UNDSS PDMS v2 bersama IDS ERP, FOLUR FIMS, platform web Pemuda Hijrah, TICMI CRM, Telkom Building dashboard, dan Alakad v2.",
    },
    architectureNote: {
      en: "Multi-project PHP, Laravel, Blade, and Vue.js implementations covering public, NGO, finance, and enterprise portals.",
      id: "Implementasi beragam proyek berbasis PHP, Laravel, Blade, dan Vue.js untuk kebutuhan korporasi, lembaga, dan komunitas.",
    },
    stack: ["PHP", "Laravel", "Vue.js", "Blade", "MySQL"],
    images: [],
  },
  {
    id: "ids-starter-kits",
    title: "IDS Starter Kits & Reusable Modules",
    group: "office",
    companyId: "ids",
    tier: "standard",
    privacy: "nda_summary",
    year: "2024 - 2026",
    role: { en: "Core Architecture Contributor", id: "Kontributor Arsitektur Inti" },
    summary: {
      en: "Engineered reusable engineering foundations across Next.js, Laravel+Vue, Vue schema-driven forms, location modules, and internal module frameworks.",
      id: "Membangun starter kit dan modul standar internal lintas Next.js, Laravel+Vue, schema form Vue, modul lokasi, dan module framework perusahaan.",
    },
    architectureNote: {
      en: "Standardized project scaffolding to reduce setup time across concurrent client projects.",
      id: "Menyeragamkan struktur proyek agar tim dapat memulai modul klien lebih cepat dan konsisten.",
    },
    stack: ["Next.js", "TypeScript", "Laravel", "Vue.js", "Docker"],
    images: [],
  },

  // =========================================================================
  // 2. OFFICE WORK - PT. REVORMA (SEP 2023 - FEB 2024)
  // =========================================================================
  {
    id: "revorma-ppob-ticketing",
    title: "PPOB Next.js Migration & Agri Ticketing",
    group: "office",
    companyId: "revorma",
    tier: "standard",
    privacy: "nda_summary",
    year: "2023 - 2024",
    role: { en: "Fullstack JavaScript (Next.js)", id: "Fullstack JavaScript (Next.js)" },
    summary: {
      en: "Led migration of an internal PPOB (Payment Point Online Bank) platform from CodeIgniter to Next.js, and built an agricultural ticketing system with real-time tracking and automated notifications.",
      id: "Memimpin migrasi platform PPOB internal dari CodeIgniter ke Next.js serta membangun sistem tiket sektor pertanian dengan pelacakan real-time dan notifikasi otomatis.",
    },
    architectureNote: {
      en: "Modernized legacy server-rendered workflows into modular Next.js pages with cleaner state and error resilience.",
      id: "Memodernisasi sistem legacy menjadi arsitektur Next.js yang lebih cepat, stabil, dan mudah dirawat.",
    },
    stack: ["Next.js", "JavaScript", "CodeIgniter", "REST API"],
    images: [],
  },

  // =========================================================================
  // 2. OFFICE WORK - PT. ANGGADA DUTA WISESA (SEP 2022 - JUL 2023)
  // =========================================================================
  {
    id: "anggada-laravel-nextjs",
    title: "Internal Enterprise Laravel-to-Next.js Migration",
    group: "office",
    companyId: "anggada",
    tier: "standard",
    privacy: "nda_summary",
    year: "2022 - 2023",
    role: { en: "Frontend JavaScript (Next.js)", id: "Frontend JavaScript (Next.js)" },
    summary: {
      en: "Migrated internal Laravel systems to Next.js, researched and recommended JavaScript frontend architectures, and integrated design and backend API contracts.",
      id: "Memigrasikan sistem internal berbasis Laravel ke Next.js, melakukan riset pemilihan framework frontend, dan mengintegrasikan antarmuka dengan tim desain serta backend.",
    },
    architectureNote: {
      en: "Decoupled frontend presentation from Laravel monoliths to boost UI responsiveness and maintainability.",
      id: "Memisahkan layer frontend dari monolit Laravel untuk meningkatkan responsivitas dan kemudahan pemeliharaan.",
    },
    stack: ["Next.js", "React.js", "JavaScript", "Laravel"],
    images: [],
  },

  // =========================================================================
  // 2. OFFICE WORK - WORK LIFE & BEYOND (JAN 2020 - AUG 2022)
  // =========================================================================
  {
    id: "wlb-business-trip-vendor",
    title: "Business Trip & Vendor E-Commerce Modules",
    group: "office",
    companyId: "wlb",
    tier: "featured",
    privacy: "legacy_safe",
    year: "2020 - 2022",
    role: { en: "Frontend JavaScript Lead (React.js)", id: "Frontend JavaScript Lead (React.js)" },
    summary: {
      en: "Led React.js frontend development for the Business Trip, Vendor Marketplace/E-Commerce, Daily Task, and Attendance modules, translating Zeplin and Figma designs with GraphQL integration.",
      id: "Memimpin pengembangan frontend React.js untuk modul Business Trip, Vendor E-Commerce, Daily Task, dan Attendance dari desain Zeplin/Figma dengan integrasi GraphQL.",
    },
    architectureNote: {
      en: "Built responsive Material UI component workflows and fixed key rendering bottlenecks in daily workforce modules.",
      id: "Menggunakan Material UI dan GraphQL serta mengoptimalkan bottleneck performa pada modul operasional harian.",
    },
    stack: ["React.js", "Material UI", "GraphQL", "JavaScript"],
    images: [
      "/images/legacy/wlb-business-trip.png",
      "/images/legacy/wlb-vendor.png",
    ],
  },

  // =========================================================================
  // 2. OFFICE WORK - CYBER BLITZ NUSANTARA (JAN 2018 - JUN 2020)
  // =========================================================================
  {
    id: "cbn-telkom-suite",
    title: "Telkom BOD (HONORIS), SKI-NKI & PKBL",
    group: "office",
    companyId: "cyber_blitz",
    tier: "featured",
    privacy: "legacy_safe",
    year: "2018 - 2020",
    role: { en: "Fullstack PHP Developer", id: "Fullstack PHP Developer" },
    summary: {
      en: "Developed core backend and enterprise modules for Telkom Indonesia: HONORIS (partner payroll/BOD reporting), SKI-NKI (employee performance evaluation), PKBL CMS portal, RBAC Dashboard, and HRM Komodo plus Pertamina, Garuda, and Jasa Marga HRM profiles.",
      id: "Mengembangkan sistem enterprise untuk Telkom Indonesia: HONORIS (penggajian mitra/BOD), SKI-NKI (penilaian kinerja karyawan), CMS PKBL, Dasbor RBAC, HRM Komodo, serta modul HRM Pertamina, Garuda, dan Jasa Marga.",
    },
    architectureNote: {
      en: "PHP Yii v1 and Yii2 architectures connected to MySQL databases and AWS S3 object storage.",
      id: "Dibangun dengan PHP Yii v1 dan Yii2 terhubung ke database MySQL dan penyimpanan AWS S3.",
    },
    stack: ["PHP", "Yii2", "Yii1", "MySQL", "Bootstrap", "AWS S3"],
    images: [
      "/images/legacy/cbn-telkom-pkbl.jpg",
      "/images/legacy/cbn-telkom-honoris.png",
      "/images/legacy/cbn-telkom-nki.png",
    ],
  },

  // =========================================================================
  // 2. OFFICE WORK - PT. INRELT (JAN 2017 - DEC 2017)
  // =========================================================================
  {
    id: "inrelt-panic-button",
    title: "SIAGA Panic Button (Polda Bengkulu & Kalteng)",
    group: "office",
    companyId: "inrelt",
    tier: "featured",
    privacy: "legacy_safe",
    year: "2017",
    role: { en: "Backend Web Developer", id: "Backend Web Developer" },
    summary: {
      en: "Built the backend dispatch and verification platform for Polda Bengkulu and Polda Kalimantan Tengah Panic Button systems, routing citizen emergency coordinates to the nearest police precinct (featured on national TV program 86).",
      id: "Membangun backend verifikasi & pusat kendali aplikasi Panic Button Polda Bengkulu dan Polda Kalimantan Tengah untuk meneruskan titik lokasi laporan darurat masyarakat ke polres terdekat (sempat tayang di acara TV 86).",
    },
    architectureNote: {
      en: "PHP Native, MySQL, jQuery, and push-notification dispatch dashboard designed for rapid emergency triage.",
      id: "Menggunakan PHP Native, MySQL, jQuery, dan dashboard peta/notifikasi cepat untuk tim komando.",
    },
    stack: ["PHP Native", "MySQL", "jQuery", "Bootstrap"],
    images: [
      "/images/legacy/inrelt-polda-bengkulu.png",
      "/images/legacy/inrelt-polda-kalteng.png",
    ],
  },
  {
    id: "inrelt-gov-hris-catalog",
    title: "Polres Jaktim, Pupuk Kujang, Adalook & HRIS",
    group: "office",
    companyId: "inrelt",
    tier: "standard",
    privacy: "legacy_safe",
    year: "2017",
    role: { en: "Fullstack PHP Developer", id: "Fullstack PHP Developer" },
    summary: {
      en: "Delivered Polres Metro Jakarta Timur SKCK/document portal (solo), PT Pupuk Kujang catalog/admin dashboard, Adalook e-commerce backend, SIMRS bug fixes, and fingerprint-integrated payroll HRIS apps (IC Finance, IC PO, PT Fajar).",
      id: "Mengerjakan portal persuratan/SKCK Polres Metro Jakarta Timur (mandiri), dashboard admin PT Pupuk Kujang, backend e-commerce Adalook, dukungan SIMRS, serta sistem absensi fingerprint & slip gaji HRIS (IC Finance, IC PO, PT Fajar).",
    },
    architectureNote: {
      en: "CodeIgniter and PHP Native applications with MySQL reporting and role-gated administrative workflows.",
      id: "Aplikasi berbasis CodeIgniter dan PHP Native dengan pelaporan MySQL serta manajemen akses admin.",
    },
    stack: ["CodeIgniter", "PHP Native", "MySQL", "jQuery"],
    images: [
      "/images/legacy/inrelt-pupuk-kujang.png",
      "/images/legacy/inrelt-adalook.png",
      "/images/legacy/inrelt-polres-jaktim.png",
    ],
  },

  // =========================================================================
  // 3. PERSONAL R&D, AI & OPEN SOURCE
  // =========================================================================
  {
    id: "opencode-premium",
    title: "OpenCode Premium (TUI Companion)",
    group: "personal_rd",
    personalSubgroup: "ai_tooling",
    tier: "featured",
    privacy: "public_repo",
    year: "2026",
    role: { en: "Creator (Open Source)", id: "Kreator (Open Source)" },
    summary: {
      en: "Personal terminal UI enhancement for OpenCode featuring a graphite/mint theme, animated pixel-art companion, contextual activity sidebar, responsive panels, and desktop audio/toast notifications.",
      id: "Plugin TUI personal untuk OpenCode dengan tema graphite/mint, avatar pixel-art bergerak, sidebar aktivitas kontekstual, panel responsif, serta notifikasi desktop.",
    },
    architectureNote: {
      en: "Public TypeScript TUI plugin crafted to improve visibility during long autonomous AI coding sessions.",
      id: "Plugin TUI TypeScript publik untuk memantau aktivitas agen coding AI secara nyaman di terminal.",
    },
    stack: ["TypeScript", "TUI", "OpenCode", "Terminal UX"],
    images: [],
    publicUrl: "https://github.com/hadimiftahulf/opencode-premium",
    publicUrlLabel: { en: "View GitHub", id: "Lihat GitHub" },
  },
  {
    id: "agent-malas",
    title: "Agent Malas (Autonomous GitHub Agent)",
    group: "personal_rd",
    personalSubgroup: "ai_tooling",
    tier: "featured",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Creator", id: "Kreator" },
    summary: {
      en: "Autonomous AI development agent that monitors GitHub issues, plans edits, creates Pull Requests, and runs automated code reviews using Gemini AI, Node.js, WebSockets, and SQLite.",
      id: "Agen developer AI otonom yang memproses issue GitHub, membuat Pull Request, dan melakukan code review otomatis menggunakan Node.js, Gemini AI, WebSocket, dan SQLite.",
    },
    architectureNote: {
      en: "Event-driven issue queue with SQLite state persistence and automated GitHub Actions / PR feedback loops.",
      id: "Antrean event issue dengan penyimpanan status SQLite serta integrasi alur PR dan GitHub Actions.",
    },
    stack: ["Node.js", "Gemini AI", "SQLite", "WebSocket", "GitHub Actions"],
    images: [],
  },
  {
    id: "local-memory-mcp",
    title: "Local Memory MCP (@vheins/local-memory-mcp)",
    group: "personal_rd",
    personalSubgroup: "ai_tooling",
    tier: "featured",
    privacy: "public_repo",
    year: "2026",
    role: { en: "Open Source Contributor (29 Commits)", id: "Kontributor Open Source (29 Commit)" },
    summary: {
      en: "Contributed 29 commits to a lightweight local-first MCP server enabling persistent AI memory with SQLite semantic search and domain-based context isolation.",
      id: "Berkontribusi 29 commit pada server MCP ringan berbasis SQLite untuk memori AI persisten dengan pencarian semantik dan isolasi konteks lokal.",
    },
    architectureNote: {
      en: "Zero external database dependencies, designed for fast retrieval across MCP-compatible coding agents.",
      id: "Tanpa ketergantungan database eksternal, fokus pada retrieval cepat di berbagai agen coding MCP.",
    },
    stack: ["TypeScript", "MCP", "SQLite", "Semantic Search"],
    images: [],
    publicUrl: "https://github.com/vheins/local-memory-mcp",
    publicUrlLabel: { en: "View GitHub", id: "Lihat GitHub" },
  },
  {
    id: "antigravity-skills",
    title: "Antigravity Skills Collection",
    group: "personal_rd",
    personalSubgroup: "ai_tooling",
    tier: "standard",
    privacy: "public_repo",
    year: "2026",
    role: { en: "Curator & Author", id: "Kurator & Penulis" },
    summary: {
      en: "Public repository of 30 specialized AI engineering skill packs covering specification, architecture, backend, frontend, security, and testing workflows.",
      id: "Repositori publik berisi 30 skill khusus untuk membimbing agen coding AI dari tahap spesifikasi, arsitektur, keamanan, hingga pengujian.",
    },
    architectureNote: {
      en: "Portable markdown skill definitions structured for repeatable multi-agent coding discipline.",
      id: "Definisi skill portabel berbasis markdown untuk menjaga konsistensi kualitas rekayasa perangkat lunak.",
    },
    stack: ["Agent Skills", "Markdown", "Workflow Automation"],
    images: [],
    publicUrl: "https://github.com/hadimiftahulf/antigravity-skills",
    publicUrlLabel: { en: "View GitHub", id: "Lihat GitHub" },
  },
  {
    id: "analisis-ml",
    title: "ML Analyst (Mobile Legends CV Scouting)",
    group: "personal_rd",
    personalSubgroup: "apps_ml",
    tier: "featured",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Creator", id: "Kreator" },
    summary: {
      en: "Computer-vision gameplay analyzer for Mobile Legends coaching and scouting, detecting minimap positions and hero picks directly from match video frames.",
      id: "Alat analisis gameplay Mobile Legends berbasis computer vision untuk kebutuhan coaching & scouting melalui deteksi hero dan minimap otomatis.",
    },
    architectureNote: {
      en: "Python CV/ML inference backend paired with web frontend, Alembic migrations, and frame preview diagnostics.",
      id: "Backend Python CV/ML dengan antarmuka web, migrasi Alembic, serta pratinjau hasil deteksi frame.",
    },
    stack: ["Python", "Computer Vision", "FastAPI", "Frontend Web"],
    images: ["/images/personal/analisis-ml-preview.jpg"],
  },
  {
    id: "clawgate-kpi-temankerja",
    title: "Clawgate, KPI Automator & Teman Kerja",
    group: "personal_rd",
    personalSubgroup: "ai_tooling",
    tier: "standard",
    privacy: "nda_summary",
    year: "2026",
    role: { en: "Creator", id: "Kreator" },
    summary: {
      en: "Personal productivity and messaging automation suite: Clawgate (Baileys WhatsApp Gateway), KPI Automator (GitHub & Basecamp KPI aggregator), and Teman Kerja (macOS Swift/Python attendance manager).",
      id: "Rangkaian tools produktivitas pribadi: Clawgate (WhatsApp Gateway Baileys), KPI Automator (rekap KPI dari GitHub & Basecamp), dan Teman Kerja (pengelola absensi desktop macOS Swift/Python).",
    },
    architectureNote: {
      en: "Combines TypeScript, Node.js, Python, and native Swift scripts for desktop reminders and automated workflows.",
      id: "Menggabungkan TypeScript, Node.js, Python, dan skrip native Swift untuk notifikasi desktop dan otomasi harian.",
    },
    stack: ["TypeScript", "Node.js", "Python", "Swift", "Baileys"],
    images: [],
  },
  {
    id: "agentic-scraping",
    title: "Agentic Scraping (Marketplace Automation)",
    group: "personal_rd",
    personalSubgroup: "ai_tooling",
    tier: "standard",
    privacy: "public_repo",
    year: "2026",
    role: { en: "Creator (Open Source)", id: "Kreator (Open Source)" },
    summary: {
      en: "Automated full-stack scraper and catalog listing bot built in TypeScript to transform supplier listings into structured marketplace posts.",
      id: "Bot scraping dan auto-listing full-stack berbahasa TypeScript untuk memproses data produk supplier menjadi postingan marketplace secara otomatis.",
    },
    architectureNote: {
      en: "Public TypeScript automation pipeline combining headless browser workflows and product feed processing.",
      id: "Pipeline otomasi TypeScript publik yang menggabungkan alur browser headless dan pemrosesan feed produk.",
    },
    stack: ["TypeScript", "Automation", "Scraping"],
    images: [],
    publicUrl: "https://github.com/hadimiftahulf/agentic-scraping",
    publicUrlLabel: { en: "View GitHub", id: "Lihat GitHub" },
  },
  {
    id: "personal-apps-elearning-erp",
    title: "Competent E-Learning, Konveksi ERP & Finance",
    group: "personal_rd",
    personalSubgroup: "apps_ml",
    tier: "standard",
    privacy: "nda_summary",
    year: "2025 - 2026",
    role: { en: "Full-Stack & Mobile Builder", id: "Full-Stack & Mobile Builder" },
    summary: {
      en: "Self-initiated product builds: Competent Learning Platform (Go Fiber + Next.js Turbo), Konveksi ERP (Flutter + Supabase garment ops & invoicing), Family Financial Management (Flutter + Supabase), plus Next.js generator tools.",
      id: "Aplikasi inisiatif pribadi: Competent Learning Platform (Go Fiber + Next.js), Konveksi ERP (Flutter + Supabase), Aplikasi Keuangan Keluarga (Flutter + Supabase), serta CLI Next.js generator.",
    },
    architectureNote: {
      en: "Cross-stack fullstack and mobile prototypes built to validate domain architectures and rapid scaffolding.",
      id: "Prototipe lintas stack web dan mobile untuk menguji arsitektur domain serta percepatan setup proyek.",
    },
    stack: ["Go (Fiber)", "Next.js", "Flutter", "Dart", "Supabase"],
    images: [],
  },
  {
    id: "legacy-personal-school",
    title: "Natic Adventure, Pinday QR & Toko Buku",
    group: "personal_rd",
    personalSubgroup: "legacy_learning",
    tier: "standard",
    privacy: "legacy_safe",
    year: "2016 - 2024",
    role: { en: "Personal / Student Developer", id: "Developer Pribadi / Siswa" },
    summary: {
      en: "Early career and learning milestones preserved from the archive: Natic Adventure (React + OpenWeather API & Flutter prototype), Pinday (QR workshop attendance in Yii2), and Toko Buku Ujikomnas (SMK Negeri 1 Katapang 2016 Laravel 5.2 POS).",
      id: "Arsip proyek belajar dan awal karier: Natic Adventure (React + OpenWeather API & Flutter), Pinday (absensi workshop QR berbasis Yii2), dan aplikasi kasir Toko Buku Ujikomnas (SMK Negeri 1 Katapang 2016, Laravel 5.2).",
    },
    architectureNote: {
      en: "Preserved legacy screenshots showcasing early foundations across PHP Laravel, Yii2, React, and Flutter.",
      id: "Dokumentasi arsip awal perjalanan pemrograman mulai dari Laravel 5.2, Yii2, React.js, hingga Flutter.",
    },
    stack: ["React.js", "Flutter", "Yii2", "Laravel 5.2", "OpenWeather API"],
    images: [
      "/images/legacy/personal-natic-web.jpg",
      "/images/legacy/personal-pinday.png",
      "/images/legacy/school-toko-buku.jpg",
    ],
  },

  // =========================================================================
  // 5. FREELANCE & CLIENT WORK
  // =========================================================================
  {
    id: "freelance-wedding-platform",
    title: "Custom Digital Wedding Invitation Suite",
    group: "freelance",
    tier: "featured",
    privacy: "public_product",
    year: "2020 - 2026",
    role: { en: "Freelance Designer & Developer", id: "Desainer & Developer Freelance" },
    summary: {
      en: "Engineered and shipped 8+ bespoke interactive digital invitation and event web experiences (including aep-ai-wedding, bale-gina, rifan-resa, pandu-siti, marwah-indra, lutfi-dinda, pitriyadi-dinda, and sholeh-cucu) with custom guest personalization and RSVP flows.",
      id: "Merancang dan merilis 8+ website undangan digital & acara kustom (termasuk aep-ai-wedding, bale-gina, rifan-resa, pandu-siti, marwah-indra, lutfi-dinda, pitriyadi-dinda, dan sholeh-cucu) dengan personalisasi nama tamu dan RSVP.",
    },
    architectureNote: {
      en: "Consolidated into a clean product showcase powered by Next.js, TypeScript, Tailwind CSS, and Vercel edge deployments.",
      id: "Dikonsolidasikan menjadi satu showcase platform undangan interaktif berbasis Next.js, TypeScript, dan Vercel.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    images: [],
    publicUrl: "https://aep-wedding.vercel.app",
    publicUrlLabel: { en: "Live Sample", id: "Contoh Live" },
  },
  {
    id: "freelance-bsm-msign-camping",
    title: "Yayasan BSM, MSIGN & Camping E-Commerce",
    group: "freelance",
    tier: "standard",
    privacy: "nda_summary",
    year: "2021 - 2024",
    role: { en: "Freelance Full-Stack Developer", id: "Freelance Full-Stack Developer" },
    summary: {
      en: "Delivered responsive web solutions for community and commercial clients: Yayasan Bani Sinergi Mandiri foundation landing page, MSIGN Advertising web app, and an online-payment Camping Equipment Rental platform (2022).",
      id: "Membangun solusi web untuk yayasan dan klien bisnis: landing page Yayasan Bani Sinergi Mandiri, web MSIGN Advertising, serta platform e-commerce penyewaan alat camping dengan pembayaran online (2022).",
    },
    architectureNote: {
      en: "Built with Next.js, responsive layouts, and payment gateway workflows tailored to Indonesian SMEs and foundations.",
      id: "Dibangun dengan Next.js, desain responsif, dan integrasi pembayaran untuk kebutuhan yayasan dan UMKM.",
    },
    stack: ["Next.js", "React.js", "Payment Integration", "Responsive Web"],
    images: [],
  },
];
