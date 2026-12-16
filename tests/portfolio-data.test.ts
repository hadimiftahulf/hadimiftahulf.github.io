import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { educationData, experienceData } from "@/data/experience";
import { profileData } from "@/data/profile";
import {
  companyDirectory,
  projectGroups,
  projectsData,
} from "@/data/projects";
import {
  filterProjects,
  getCompanyCounts,
  getGroupCounts,
  groupOfficeProjectsByCompany,
} from "@/lib/portfolio-utils";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const PRIVATE_ORG_PATTERNS = [
  "github.com/Hillir-Tech",
  "github.com/idsolutions-id",
  "github.com/saffteen-studio",
  "github.com/hafagu-projects",
  "github.com/NovicePlus",
  "github.com/drag-on-code",
];

function collectStrings(obj: unknown): string[] {
  if (typeof obj === "string") return [obj];
  if (Array.isArray(obj)) return obj.flatMap(collectStrings);
  if (obj && typeof obj === "object") {
    return Object.values(obj).flatMap(collectStrings);
  }
  return [];
}

describe("Portfolio dataset & SPEC AC-2 integrity", () => {
  it("contains projects across all 4 top-level groups and all 7 companies", () => {
    const groupCounts = getGroupCounts(projectsData);
    for (const group of projectGroups) {
      expect(groupCounts[group.id]).toBeGreaterThan(0);
    }

    const companyCounts = getCompanyCounts(projectsData);
    for (const company of companyDirectory) {
      expect(companyCounts[company.id]).toBeGreaterThan(0);
    }
  });

  it("ensures every office project maps to a valid companyId", () => {
    const validCompanies = new Set(companyDirectory.map((c) => c.id));
    const officeProjects = projectsData.filter((p) => p.group === "office");

    expect(officeProjects.length).toBeGreaterThan(0);
    for (const item of officeProjects) {
      expect(item.companyId).toBeDefined();
      expect(validCompanies.has(item.companyId!)).toBe(true);
    }

    const grouped = groupOfficeProjectsByCompany(projectsData);
    expect(grouped.length).toBe(companyDirectory.length);
  });

  it("has zero em-dashes or en-dashes across all visible bilingual copy", () => {
    const allStrings = [
      ...collectStrings(profileData),
      ...collectStrings(experienceData),
      ...collectStrings(educationData),
      ...collectStrings(projectGroups),
      ...collectStrings(companyDirectory),
      ...collectStrings(projectsData),
    ];

    for (const value of allStrings) {
      expect(value).not.toMatch(/[—–]/);
    }
  });

  it("never exposes private GitHub org repository URLs in links or prose", () => {
    const allProjectStrings = collectStrings(projectsData);
    for (const value of allProjectStrings) {
      for (const privatePrefix of PRIVATE_ORG_PATTERNS) {
        expect(value).not.toContain(privatePrefix);
      }
    }

    const visibleCatalogText = [
      ...collectStrings(projectGroups),
      ...allProjectStrings,
    ]
      .join(" ")
      .toLowerCase();
    expect(visibleCatalogText).not.toContain("hafagu");
    expect(visibleCatalogText).not.toContain("novice");
    expect(visibleCatalogText).not.toContain("drag-on-code");

    for (const project of projectsData) {
      if (project.privacy === "nda_summary") {
        expect(project.publicUrl).toBeUndefined();
      }
    }
  });

  it("verifies every referenced image and CV PDF exists on disk without PII assets", () => {
    expect(
      fs.existsSync(path.join(PUBLIC_DIR, profileData.portrait.replace(/^\//, "")))
    ).toBe(true);
    expect(
      fs.existsSync(path.join(PUBLIC_DIR, profileData.cvUrl.replace(/^\//, "")))
    ).toBe(true);
    expect(
      fs.existsSync(path.join(PUBLIC_DIR, "images/legacy/inrelt-ic-finance.png"))
    ).toBe(false);

    for (const project of projectsData) {
      for (const imgPath of project.images) {
        const resolved = path.join(PUBLIC_DIR, imgPath.replace(/^\//, ""));
        expect(fs.existsSync(resolved), `Missing asset: ${imgPath}`).toBe(true);
      }
    }
  });

  it("filters accurately by group, company, architectureNote, and search query", () => {
    const hillirItems = filterProjects(projectsData, {
      group: "office",
      company: "hillir",
      query: "",
    });
    expect(hillirItems.length).toBeGreaterThan(0);
    expect(hillirItems.every((i) => i.companyId === "hillir")).toBe(true);

    const verixSearch = filterProjects(projectsData, {
      group: "all",
      company: "all",
      query: "verix",
    });
    expect(verixSearch.map((i) => i.id)).toContain("hillir-verix");

    const trackieSearch = filterProjects(projectsData, {
      group: "all",
      company: "all",
      query: "Bot-PM",
    });
    expect(trackieSearch.map((i) => i.id)).toContain("hillir-trackie");

    const ffmpegSearch = filterProjects(projectsData, {
      group: "all",
      company: "all",
      query: "OpenCV",
    });
    expect(ffmpegSearch.map((i) => i.id)).toContain("creator-studio");
  });
});
