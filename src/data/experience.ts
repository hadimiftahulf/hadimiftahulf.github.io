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
        "Delivered Odoo add-ons in Python for CVSA, KMCL, and BSM (RBAC & project management), contributed to Go-based HR Dashboard, UNDSS PDMS v2, IDS ERP, FOLUR FIMS, and Pemuda Hijrah.",
      ],
      id: [
        "Merancang dan membangun Tekmira Silapi (1.850+ commit pada dashboard inti, modul laboratorium, dan jadwal kerja) menggunakan Laravel, Vue.js, UIkit, dan MySQL.",
        "Mengembangkan add-on Odoo Python untuk CVSA, KMCL, dan BSM (RBAC & manajemen proyek), serta berkontribusi di HR Dashboard (Go), UNDSS PDMS v2, IDS ERP, FOLUR FIMS, dan Pemuda Hijrah.",
      ],
    },
    stack: ["Laravel", "Vue.js", "Go", "Python (Odoo)", "Next.js", "MySQL", "JWT"],
  },
  {
    id: "revorma",
    company: "PT. Revorma",
    location: "Bandung, West Java",
    period: { en: "Aug 2023 - Jan 2024", id: "Agu 2023 - Jan 2024" },
    role: { en: "Full-Stack Developer (Freelance)", id: "Full-Stack Developer (Freelance)" },
    summary: {
      en: "Migrated a legacy PHP platform to Next.js and built operational ticketing software for the agricultural sector.",
      id: "Memigrasikan sistem PHP lama ke Next.js serta membangun sistem tiket operasional untuk sektor agrikultur.",
    },
    highlights: {
      en: [
        "Migrated an internal PPOB (Payment Point Online Bank) platform from CodeIgniter to Next.js.",
        "Built and deployed an agricultural ticketing system featuring real-time tracking and automated notifications.",
      ],
      id: [
        "Memigrasikan platform PPOB internal dari CodeIgniter ke Next.js.",
        "Mengembangkan sistem tiket sektor pertanian dengan pelacakan real-time dan notifikasi otomatis.",
      ],
    },
    stack: ["Next.js", "JavaScript", "CodeIgniter", "REST API"],
  },
  {
    id: "anggada",
    company: "PT. Anggada Duta Wisesa",
    location: "Indonesia",
    period: { en: "Nov 2022 - May 2023", id: "Nov 2022 - Mei 2023" },
    role: { en: "Frontend Web Developer (Contract)", id: "Frontend Web Developer (Kontrak)" },
    summary: {
      en: "Built the user interface of an internal procurement application and researched frontend technologies for the team.",
      id: "Membangun tampilan aplikasi pengadaan internal serta melakukan riset teknologi frontend untuk tim.",
    },
    highlights: {
      en: [
        "Built the internal procurement application interface with Next.js and Ant Design.",
        "Researched frontend technologies for the team.",
      ],
      id: [
        "Membangun tampilan aplikasi pengadaan internal dengan Next.js dan Ant Design.",
        "Melakukan riset teknologi frontend untuk tim.",
      ],
    },
    stack: ["Next.js", "React.js", "Ant Design", "JavaScript"],
  },
  {
    id: "wlb",
    company: "Work Life & Beyond",
    location: "Bandung, West Java",
    period: { en: "Jan 2020 - Jul 2022", id: "Jan 2020 - Jul 2022" },
    role: { en: "Frontend Engineer", id: "Frontend Engineer" },
    summary: {
      en: "Built e-commerce and business trip modules with React.js, Material UI, and GraphQL, and supported the team on other modules.",
      id: "Membangun modul e-commerce dan business trip dengan React.js, Material UI, dan GraphQL, serta membantu tim di modul lain.",
    },
    highlights: {
      en: [
        "Built the Business Trip and Vendor/E-Commerce modules from Zeplin and Figma designs and integrated their APIs.",
        "Supported the team with fixes on the Daily Task and Attendance modules.",
      ],
      id: [
        "Membangun modul Business Trip dan Vendor/E-Commerce dari desain Zeplin/Figma serta integrasi API-nya.",
        "Membantu tim memperbaiki modul Daily Task dan Attendance.",
      ],
    },
    stack: ["React.js", "Material UI", "GraphQL", "JavaScript"],
  },
  {
    id: "cyber_blitz",
    company: "Cyber Blitz Nusantara",
    location: "Bandung, West Java",
    period: { en: "Jan 2018 - Jan 2020", id: "Jan 2018 - Jan 2020" },
    role: { en: "Web Programmer", id: "Web Programmer" },
    summary: {
      en: "Developed HR and performance applications for Telkom, Pertamina, Garuda, and Jasa Marga.",
      id: "Mengembangkan sistem kinerja, honorarium, dan HRM skala enterprise untuk Telkom, Pertamina, Garuda, dan Jasa Marga.",
    },
    highlights: {
      en: [
        "Developed Telkom applications: SKI-NKI, BOD (HONORIS), PKBL CMS, RBAC Dashboard, and HRM Komodo.",
        "Built HRM profile modules for enterprise clients including Pertamina, Garuda, and Jasa Marga.",
      ],
      id: [
        "Membangun aplikasi Telkom SKI-NKI, BOD (HONORIS), CMS PKBL, Dasbor RBAC, dan HRM Komodo.",
        "Membangun modul profil HRM untuk klien korporasi seperti Pertamina, Garuda, dan Jasa Marga.",
      ],
    },
    stack: ["PHP", "Yii1 / Yii2", "MySQL", "jQuery", "Bootstrap", "AWS S3"],
  },
  {
    id: "inrelt",
    company: "PT. Inrelt",
    location: "Bandung, West Java",
    period: { en: "Jan 2017 - Sep 2017", id: "Jan 2017 - Sep 2017" },
    role: { en: "Full-Stack Developer (Contract)", id: "Full-Stack Developer (Kontrak)" },
    summary: {
      en: "Maintained a public-safety application and worked on a product catalog and internal HRM tools.",
      id: "Memelihara aplikasi tanggap darurat serta mengerjakan katalog produk dan aplikasi HRM internal.",
    },
    highlights: {
      en: [
        "Fixed bugs in the Panic Button application.",
        "Worked on the Pupuk Kujang product catalog and an internal HRM application.",
      ],
      id: [
        "Memperbaiki bug aplikasi Panic Button.",
        "Mengerjakan katalog produk Pupuk Kujang dan aplikasi HRM internal.",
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
