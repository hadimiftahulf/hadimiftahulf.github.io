import {
  companyDirectory,
  projectGroups,
  type CompanyId,
  type ProjectGroupId,
  type ProjectItem,
} from "@/data/projects";

export interface PortfolioFilterState {
  group: ProjectGroupId | "all";
  company: CompanyId | "all";
  query: string;
}

export function isValidGroup(value: string | null): value is ProjectGroupId {
  return projectGroups.some((g) => g.id === value);
}

export function isValidCompany(value: string | null): value is CompanyId {
  return companyDirectory.some((c) => c.id === value);
}

export function filterProjects(
  items: ProjectItem[],
  state: PortfolioFilterState
): ProjectItem[] {
  const normalizedQuery = state.query.trim().toLowerCase();

  return items.filter((item) => {
    if (state.group !== "all" && item.group !== state.group) {
      return false;
    }

    if (
      state.group === "office" &&
      state.company !== "all" &&
      item.companyId !== state.company
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const companyName =
      companyDirectory.find((c) => c.id === item.companyId)?.name ?? "";

    const haystack = [
      item.title,
      item.summary.en,
      item.summary.id,
      item.architectureNote.en,
      item.architectureNote.id,
      item.role.en,
      item.role.id,
      item.year,
      companyName,
      ...item.stack,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getGroupCounts(
  items: ProjectItem[]
): Record<ProjectGroupId | "all", number> {
  const counts: Record<ProjectGroupId | "all", number> = {
    all: items.length,
    own_products: 0,
    office: 0,
    personal_rd: 0,
    freelance: 0,
  };

  for (const item of items) {
    counts[item.group] += 1;
  }

  return counts;
}

export function getCompanyCounts(
  items: ProjectItem[]
): Record<CompanyId | "all", number> {
  const officeItems = items.filter((i) => i.group === "office");
  const counts: Record<CompanyId | "all", number> = {
    all: officeItems.length,
    hillir: 0,
    ids: 0,
    revorma: 0,
    anggada: 0,
    wlb: 0,
    cyber_blitz: 0,
    inrelt: 0,
  };

  for (const item of officeItems) {
    if (item.companyId) {
      counts[item.companyId] += 1;
    }
  }

  return counts;
}

export function groupOfficeProjectsByCompany(items: ProjectItem[]) {
  return companyDirectory
    .map((company) => ({
      company,
      projects: items.filter(
        (item) => item.group === "office" && item.companyId === company.id
      ),
    }))
    .filter((bucket) => bucket.projects.length > 0);
}
