import type { CompanyId } from "./projects";

export interface ExperienceItem {
  id: CompanyId;
  company: string;
  location: string;
  period: { en: string; id: string };
  role: { en: string; id: string };
  summary: { en: string; id: string };
  highlights: { en: string[]; id: string[] };
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: { en: string; id: string };
  period: string;
  coursework: { en: string; id: string };
}

export const experienceData: ExperienceItem[] = [
  {
    id: "hillir",
    company: "Hillir Digital",
    location: "Remote",
    period: { en: "Apr 2026 - Present", id: "Apr 2026 - Sekarang" },
    role: { en: "Full-Stack Developer", id: "Full-Stack Developer" },
    summary: {
      en: "Own the full lifecycle from coding to release for internal products as sole developer, turning UI/UX team designs into production web, API, and ops platforms.",
      id: "Mengelola siklus penuh dari pengembangan hingga rilis untuk produk internal sebagai pengembang utama, mengimplementasikan desain tim UI/UX menjadi aplikasi produksi.",
    },
    highlights: {
      en: [
        "Built and shipped Verix (ads operations dashboard), Trackie (project management with Go backend & MCP), Carousel, Static Image (Ad Studio), MOS Data Hub, Culture, and Notes.",
        "Engineered Virtual Office (Walkie) overlay and active-hours tracking service plus internal engineering tooling (WLA, Bottleneck Tracker, Server Monitor, Hillir AI).",
      ],
      id: [
        "Membangun dan merilis Verix (dashboard operasional iklan), Trackie (manajemen proyek dengan backend Go & MCP), Carousel, Static Image (Ad Studio), MOS Data Hub, Culture, dan Notes.",
        "Mengembangkan overlay virtual office Walkie serta layanan pelacakan jam aktif beserta perangkat ops internal (WLA, Bottleneck Tracker, Server Monitor, Hillir AI).",
      ],
    },
    stack: ["Next.js", "NestJS", "Go", "TypeScript", "Python", "Flutter", "Tailwind CSS"],
  },
  {
    id: "ids",
    company: "PT. Inovasi Dinamika Solusi",
    location: "Bandung, West Java",
    period: { en: "Mar 2024 - Apr 2026", id: "Mar 2024 - Apr 2026" },
    role: { en: "Full-Stack Developer", id: "Full-Stack Developer" },
    summary: {
      en: "Built scalable enterprise platforms, Odoo Python add-ons, JWT-secured web services, and reusable atomic design frontend architectures.",
      id: "Merancang aplikasi enterprise skalabel, add-on Odoo Python, layanan API berautentikasi JWT, serta komponen frontend berbasis desain atomik.",
    },
    highlights: {
      en: [
        "Architected and developed Tekmira Silapi (1,850+ commits across core dashboard, laboratory, and working schedule modules) with Laravel, Vue.js, UIkit, and MySQL.",
        "Delivered Odoo add-ons in Python for CVSA and KMCL (RBAC & project management), contributed to Go-based HR Dashboard, UNDSS PDMS v2, IDS ERP, FOLUR FIMS, and Pemuda Hijrah.",
      ],
      id: [
        "Merancang dan membangun Tekmira Silapi (1.850+ commit pada dashboard inti, modul laboratorium, dan jadwal kerja) menggunakan Laravel, Vue.js, UIkit, dan MySQL.",
        "Mengembangkan add-on Odoo Python untuk CVSA & KMCL (RBAC & manajemen proyek), serta berkontribusi di HR Dashboard (Go), UNDSS PDMS v2, IDS ERP, FOLUR FIMS, dan Pemuda Hijrah.",
      ],
    },
    stack: ["Laravel", "Vue.js", "Go", "Python (Odoo)", "Next.js", "MySQL", "JWT"],
  },
  {
    id: "revorma",
    company: "PT. Revorma",
    location: "Indonesia",
    period: { en: "Sep 2023 - Feb 2024", id: "Sep 2023 - Feb 2024" },
    role: { en: "Fullstack JavaScript (Next.js)", id: "Fullstack JavaScript (Next.js)" },
    summary: {
      en: "Led legacy PHP migrations to Next.js and built real-time operational ticketing software for the agricultural sector.",
      id: "Memimpin migrasi sistem PHP lama ke Next.js serta membangun sistem tiket operasional real-time untuk sektor agrikultur.",
    },
    highlights: {
      en: [
        "Led migration of an internal PPOB (Payment Point Online Bank) platform from CodeIgniter to Next.js.",
        "Built and deployed an agricultural ticketing system featuring real-time tracking and automated notifications.",
      ],
      id: [
        "Memimpin migrasi platform PPOB internal dari CodeIgniter ke Next.js untuk kecepatan dan skalabilitas.",
        "Mengembangkan sistem tiket sektor pertanian dengan pelacakan real-time dan notifikasi otomatis.",
      ],
    },
    stack: ["Next.js", "JavaScript", "CodeIgniter", "REST API"],
  },
  {
    id: "anggada",
    company: "PT. Anggada Duta Wisesa",
    location: "Indonesia",
    period: { en: "Sep 2022 - Jul 2023", id: "Sep 2022 - Jul 2023" },
    role: { en: "Frontend JavaScript (Next.js), Support Engineer", id: "Frontend JavaScript (Next.js), Support Engineer" },
    summary: {
      en: "Modernized internal Laravel applications to Next.js and evaluated JavaScript frameworks for company-wide adoption.",
      id: "Memodernisasi sistem internal dari Laravel ke Next.js serta mengevaluasi standar framework frontend internal.",
    },
    highlights: {
      en: [
        "Migrated internal enterprise views from Laravel Blade to Next.js, improving frontend responsiveness.",
        "Evaluated JavaScript frameworks and collaborated with design and backend teams on integration standards.",
      ],
      id: [
        "Memigrasikan sistem internal dari Laravel ke Next.js untuk meningkatkan performa dan responsivitas UI.",
        "Mengevaluasi framework JavaScript dan berkolaborasi dengan tim desain serta backend untuk integrasi.",
      ],
    },
    stack: ["Next.js", "React.js", "Laravel", "JavaScript"],
  },
  {
    id: "wlb",
    company: "Work Life & Beyond",
    location: "Indonesia",
    period: { en: "Jan 2020 - Aug 2022", id: "Jan 2020 - Agu 2022" },
    role: { en: "Frontend JavaScript (React.js), Support Engineer", id: "Frontend JavaScript (React.js), Support Engineer" },
    summary: {
      en: "Led frontend feature modules in React.js, Material UI, and GraphQL while resolving bottlenecks in daily HR/operations workflows.",
      id: "Memimpin pengembangan modul frontend di React.js, Material UI, dan GraphQL serta memperbaiki bottleneck performa aplikasi harian.",
    },
    highlights: {
      en: [
        "Led development of Business Trip and Vendor/E-Commerce modules translated faithfully from Zeplin and Figma designs.",
        "Optimized bottlenecks and fixed critical bugs across Daily Task and Attendance modules.",
      ],
      id: [
        "Memimpin pengembangan modul Business Trip dan Vendor/E-Commerce dari desain Zeplin/Figma.",
        "Mengatasi bottleneck performa dan bug pada modul Daily Task serta Attendance.",
      ],
    },
    stack: ["React.js", "Material UI", "GraphQL", "JavaScript"],
  },
  {
    id: "cyber_blitz",
    company: "Cyber Blitz Nusantara",
    location: "Indonesia",
    period: { en: "Jan 2018 - Jun 2020", id: "Jan 2018 - Jun 2020" },
    role: { en: "Fullstack PHP, Support Engineer", id: "Fullstack PHP, Support Engineer" },
    summary: {
      en: "Delivered mission-critical enterprise and state-owned HR/performance portals for Telkom, Pertamina, Garuda, and Jasa Marga.",
      id: "Mengembangkan sistem kinerja, honorarium, dan HRM skala enterprise untuk Telkom, Pertamina, Garuda, dan Jasa Marga.",
    },
    highlights: {
      en: [
        "Led backend and fullstack work on Telkom SKI-NKI, BOD (HONORIS), PKBL CMS, RBAC Dashboard, and HRM Komodo.",
        "Designed and implemented HRM profile modules for enterprise clients including Pertamina, Garuda, and Jasa Marga.",
      ],
      id: [
        "Membangun aplikasi Telkom SKI-NKI, BOD (HONORIS), CMS PKBL, Dasbor RBAC, dan HRM Komodo.",
        "Merancang modul profil HRM untuk klien korporasi seperti Pertamina, Garuda, dan Jasa Marga.",
      ],
    },
    stack: ["PHP", "Yii1 / Yii2", "MySQL", "jQuery", "Bootstrap", "AWS S3"],
  },
  {
    id: "inrelt",
    company: "PT. Inrelt",
    location: "Indonesia",
    period: { en: "Jan 2017 - Dec 2017", id: "Jan 2017 - Des 2017" },
    role: { en: "Fullstack PHP, Support Engineer", id: "Fullstack PHP, Support Engineer" },
    summary: {
      en: "Built public-safety dispatch platforms, government document portals, e-commerce catalogs, and fingerprint-integrated HRIS tools.",
      id: "Membangun sistem tanggap darurat kepolisian, portal persuratan, e-commerce, serta aplikasi HRIS berbasis fingerprint.",
    },
    highlights: {
      en: [
        "Created the Panic Button emergency system for Polda Bengkulu (featured on national TV) and Polda Kalimantan Tengah.",
        "Built Polres Jaktim SKCK portal, Pupuk Kujang catalog/admin dashboard, Adalook backend, SIMRS support, and internal fingerprint HRIS.",
      ],
      id: [
        "Membuat sistem Panic Button untuk Polda Bengkulu (sempat tayang di TV nasional) dan Polda Kalimantan Tengah.",
        "Membangun portal surat Polres Jaktim, admin katalog Pupuk Kujang, backend Adalook, support SIMRS, dan HRIS fingerprint internal.",
      ],
    },
    stack: ["PHP Native", "CodeIgniter", "MySQL", "jQuery", "Bootstrap"],
  },
];

export const educationData: EducationItem = {
  institution: "SMK Negeri 1 Katapang",
  degree: {
    en: "Software Engineering (Rekayasa Perangkat Lunak)",
    id: "Rekayasa Perangkat Lunak (RPL)",
  },
  period: "2014 - 2017",
  coursework: {
    en: "Software Engineering, Database Systems, Web Development, Object-Oriented Programming, Networking, System Analysis, and Software Testing.",
    id: "Rekayasa Perangkat Lunak, Basis Data, Pengembangan Web, Pemrograman Berorientasi Objek, Jaringan, Analisis Sistem, dan Pengujian Perangkat Lunak.",
  },
};
