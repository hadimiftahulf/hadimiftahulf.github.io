export type Language = "en" | "id";

export interface NavCopy {
  home: string;
  projects: string;
  experience: string;
  capabilities: string;
  contactCta: string;
  skipToContent: string;
  primaryNavLabel: string;
  mobileNavLabel: string;
  switchLanguageLabel: string;
  switchToLightLabel: string;
  switchToDarkLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroCopy {
  headline: string;
  subtext: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface ProfileLocalized {
  role: string;
  location: string;
  nav: NavCopy;
  hero: HeroCopy;
  stackSection: {
    title: string;
    subtitle: string;
    groups: {
      id: string;
      title: string;
      items: string[];
    }[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearchLabel: string;
    allGroupsLabel: string;
    allCompaniesLabel: string;
    companyFilterLabel: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilter: string;
    viewDetails: string;
    privateBadge: string;
    ndaNote: string;
    overviewHeading: string;
    architectureHeading: string;
    closeDialogLabel: string;
    prevLabel: string;
    nextLabel: string;
    prevScreenshotLabel: string;
    nextScreenshotLabel: string;
    openLinkLabel: string;
  };
  experienceSection: {
    title: string;
    subtitle: string;
    educationTitle: string;
    filterProjectsLabel: string;
  };
  contactSection: {
    title: string;
    subtitle: string;
    channels: {
      label: string;
      value: string;
      href: string;
      kind: "email" | "whatsapp" | "linkedin" | "github" | "saffteen" | "cv";
    }[];
  };
  footer: {
    rights: string;
    availability: string;
  };
}

export const profileData = {
  name: "Hadi Miftahul Fadly",
  shortName: "Hadi M. Fadly",
  portrait: "/images/hadi-portrait.jpg",
  cvUrl: "/CV-Hadi-Miftahul-Fadly.pdf",
  socials: {
    email: "mailto:hadimiftahulf@gmail.com",
  },
  en: {
    role: "Full-Stack Developer & AI Product Builder",
    location: "West Java, Indonesia",
    nav: {
      home: "Overview",
      projects: "Projects",
      experience: "Experience",
      capabilities: "Stack",
      contactCta: "Contact Me",
      skipToContent: "Skip to main content",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Mobile navigation",
      switchLanguageLabel: "Switch language to Indonesian",
      switchToLightLabel: "Switch to light theme",
      switchToDarkLabel: "Switch to dark theme",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
    },
    hero: {
      headline: "Full-stack Developer.",
      subtext:
        "9+ years building complete web, mobile, desktop, and AI systems, from frontend to backend.",
      primaryCta: "View work",
      secondaryCta: "Download CV",
    },
    stackSection: {
      title: "Core Stack.",
      subtitle:
        "Production technologies mastered across frontend, backend, mobile apps, and AI developer workflows.",
      groups: [
        {
          id: "frontend",
          title: "Frontend",
          items: ["JavaScript", "TypeScript", "React.js", "Vue.js", "Next.js"],
        },
        {
          id: "backend",
          title: "Backend",
          items: [
            "Go",
            "NestJS",
            "Laravel",
            "Node.js",
            "Odoo (Python)",
            "REST API",
            "JWT",
          ],
        },
        {
          id: "styling",
          title: "Styling & UI",
          items: ["Tailwind CSS", "UIkit", "Ant Design"],
        },
        {
          id: "database",
          title: "Database",
          items: ["PostgreSQL", "MySQL", "Redis"],
        },
        {
          id: "mobile_tools",
          title: "Mobile, AI & Tools",
          items: [
            "Flutter",
            "Electron",
            "MCP Servers",
            "Gemini AI",
            "Git",
            "Docker",
            "Vite",
            "Webpack",
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: "Grouped Portfolio",
      title: "All work.",
      subtitle:
        "Organized cleanly across own products, company engagements, personal R&D, and client work.",
      searchPlaceholder: "Search projects or stack...",
      clearSearchLabel: "Clear search",
      allGroupsLabel: "All",
      allCompaniesLabel: "All Companies",
      companyFilterLabel: "Company Filter",
      emptyTitle: "No matching projects found",
      emptyBody:
        "Try clearing the search query or switching to another portfolio group.",
      resetFilter: "Reset Filters",
      viewDetails: "Inspect",
      privateBadge: "Private",
      ndaNote: "Private client or internal system summarized without private code links.",
      overviewHeading: "Overview",
      architectureHeading: "Architecture & Implementation",
      closeDialogLabel: "Close dialog",
      prevLabel: "Prev",
      nextLabel: "Next",
      prevScreenshotLabel: "Previous screenshot",
      nextScreenshotLabel: "Next screenshot",
      openLinkLabel: "Open Link",
    },
    experienceSection: {
      title: "Career Progression",
      subtitle:
        "9+ years across remote SaaS teams, software consultancies, enterprise integrators, and product engineering.",
      educationTitle: "Education",
      filterProjectsLabel: "Filter projects",
    },
    contactSection: {
      title: "Work Together",
      subtitle:
        "Open to senior full-stack roles, technical consulting, and custom web, mobile, or AI product delivery.",
      channels: [
        {
          label: "Email",
          value: "hadimiftahulf@gmail.com",
          href: "mailto:hadimiftahulf@gmail.com",
          kind: "email",
        },
        {
          label: "WhatsApp",
          value: "+62 896-5601-2756",
          href: "https://wa.me/6289656012756",
          kind: "whatsapp",
        },
        {
          label: "LinkedIn",
          value: "linkedin.com/in/hadi-miftahul-fadly-4a923b183",
          href: "https://www.linkedin.com/in/hadi-miftahul-fadly-4a923b183",
          kind: "linkedin",
        },
        {
          label: "GitHub",
          value: "github.com/hadimiftahulf",
          href: "https://github.com/hadimiftahulf",
          kind: "github",
        },
        {
          label: "Own Studio",
          value: "saffteen.web.id",
          href: "https://saffteen.web.id",
          kind: "saffteen",
        },
        {
          label: "Resume PDF",
          value: "CV Hadi Miftahul Fadly (2026)",
          href: "/CV-Hadi-Miftahul-Fadly.pdf",
          kind: "cv",
        },
      ],
    },
    footer: {
      rights: "Hadi Miftahul Fadly. Built with Next.js static export.",
      availability: "Based in West Java, Indonesia. Available for remote & B2B collaboration.",
    },
  } satisfies ProfileLocalized,
  id: {
    role: "Full-Stack Developer & AI Product Builder",
    location: "Jawa Barat, Indonesia",
    nav: {
      home: "Profil",
      projects: "Portofolio",
      experience: "Pengalaman",
      capabilities: "Stack",
      contactCta: "Hubungi Saya",
      skipToContent: "Langsung ke konten utama",
      primaryNavLabel: "Navigasi utama",
      mobileNavLabel: "Navigasi mobile",
      switchLanguageLabel: "Ganti bahasa ke Inggris",
      switchToLightLabel: "Ubah ke tema terang",
      switchToDarkLabel: "Ubah ke tema gelap",
      openMenuLabel: "Buka menu",
      closeMenuLabel: "Tutup menu",
    },
    hero: {
      headline: "Full-stack Developer.",
      subtext:
        "9+ tahun membangun sistem web, mobile, desktop, dan AI secara utuh, dari frontend sampai backend.",
      primaryCta: "Lihat karya",
      secondaryCta: "Unduh CV",
    },
    stackSection: {
      title: "Stack yang dikuasai.",
      subtitle:
        "Seluruh teknologi produksi yang digunakan secara harian dari antarmuka web, backend, mobile, hingga workflow AI.",
      groups: [
        {
          id: "frontend",
          title: "Frontend",
          items: ["JavaScript", "TypeScript", "React.js", "Vue.js", "Next.js"],
        },
        {
          id: "backend",
          title: "Backend",
          items: [
            "Go",
            "NestJS",
            "Laravel",
            "Node.js",
            "Odoo (Python)",
            "REST API",
            "JWT",
          ],
        },
        {
          id: "styling",
          title: "Styling & UI",
          items: ["Tailwind CSS", "UIkit", "Ant Design"],
        },
        {
          id: "database",
          title: "Database",
          items: ["PostgreSQL", "MySQL", "Redis"],
        },
        {
          id: "mobile_tools",
          title: "Mobile, AI & Tools",
          items: [
            "Flutter",
            "Electron",
            "MCP Servers",
            "Gemini AI",
            "Git",
            "Docker",
            "Vite",
            "Webpack",
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: "Portofolio Terstruktur",
      title: "Semua karya.",
      subtitle:
        "Dikelompokkan rapi antara produk sendiri, pekerjaan kantor per perusahaan, R&D pribadi, dan proyek klien.",
      searchPlaceholder: "Cari proyek atau stack...",
      clearSearchLabel: "Hapus pencarian",
      allGroupsLabel: "Semua",
      allCompaniesLabel: "Semua Kantor",
      companyFilterLabel: "Filter Perusahaan",
      emptyTitle: "Belum ada proyek yang cocok",
      emptyBody:
        "Coba hapus kata kunci pencarian atau pilih kategori portofolio lainnya.",
      resetFilter: "Reset Filter",
      viewDetails: "Detail",
      privateBadge: "Privat",
      ndaNote: "Sistem internal/klien dirangkum secara umum tanpa tautan repo privat.",
      overviewHeading: "Ringkasan",
      architectureHeading: "Arsitektur & Implementasi",
      closeDialogLabel: "Tutup dialog",
      prevLabel: "Sebelumnya",
      nextLabel: "Berikutnya",
      prevScreenshotLabel: "Screenshot sebelumnya",
      nextScreenshotLabel: "Screenshot berikutnya",
      openLinkLabel: "Buka Tautan",
    },
    experienceSection: {
      title: "Perjalanan Karier",
      subtitle:
        "9+ tahun berkarya di tim SaaS remote, konsultan perangkat lunak, integrator enterprise, dan pembangunan produk mandiri.",
      educationTitle: "Pendidikan",
      filterProjectsLabel: "Lihat proyek",
    },
    contactSection: {
      title: "Mari Berkolaborasi",
      subtitle:
        "Terbuka untuk posisi senior full-stack, konsultasi teknis, maupun pembuatan produk web, mobile, dan otomasi AI.",
      channels: [
        {
          label: "Email",
          value: "hadimiftahulf@gmail.com",
          href: "mailto:hadimiftahulf@gmail.com",
          kind: "email",
        },
        {
          label: "WhatsApp",
          value: "+62 896-5601-2756",
          href: "https://wa.me/6289656012756",
          kind: "whatsapp",
        },
        {
          label: "LinkedIn",
          value: "linkedin.com/in/hadi-miftahul-fadly-4a923b183",
          href: "https://www.linkedin.com/in/hadi-miftahul-fadly-4a923b183",
          kind: "linkedin",
        },
        {
          label: "GitHub",
          value: "github.com/hadimiftahulf",
          href: "https://github.com/hadimiftahulf",
          kind: "github",
        },
        {
          label: "Studio Pribadi",
          value: "saffteen.web.id",
          href: "https://saffteen.web.id",
          kind: "saffteen",
        },
        {
          label: "Unduh CV PDF",
          value: "CV Hadi Miftahul Fadly (2026)",
          href: "/CV-Hadi-Miftahul-Fadly.pdf",
          kind: "cv",
        },
      ],
    },
    footer: {
      rights: "Hadi Miftahul Fadly. Dibangun dengan Next.js static export.",
      availability: "Berbasis di Jawa Barat, Indonesia. Tersedia untuk kerja remote & kolaborasi B2B.",
    },
  } satisfies ProfileLocalized,
};
