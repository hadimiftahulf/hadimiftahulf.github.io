"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CaretLeft, CaretRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import { profileData, type Language } from "@/data/profile";
import {
  companyDirectory,
  projectGroups,
  projectsData,
  type CompanyId,
  type GroupMeta,
  type PersonalSubgroupId,
  type ProjectGroupId,
  type ProjectItem,
} from "@/data/projects";
import {
  filterProjects,
  getCompanyCounts,
  getGroupCounts,
  groupOfficeProjectsByCompany,
  isValidCompany,
  isValidGroup,
} from "@/lib/portfolio-utils";
import { useLanguage } from "@/components/providers/language-provider";
import { ProjectCard } from "@/components/ui/project-card";
import { ProjectModal } from "@/components/ui/project-modal";

const PERSONAL_SUBGROUP_LABELS: Record<
  PersonalSubgroupId,
  { en: string; id: string }
> = {
  ai_tooling: {
    en: "AI Agents & Developer Tooling",
    id: "Agen AI & Perangkat Developer",
  },
  apps_ml: {
    en: "Applications & Machine Learning",
    id: "Aplikasi & Machine Learning",
  },
  legacy_learning: {
    en: "Early Archives & Learning Projects",
    id: "Arsip Awal & Proyek Belajar",
  },
};

const URL_EVENT = "portfolio:urlchange";

function updateUrlParams(
  group: ProjectGroupId | "all",
  company: CompanyId | "all",
  emit = true
) {
  try {
    const url = new URL(window.location.href);
    if (group === "all") {
      url.searchParams.delete("group");
      url.searchParams.delete("company");
    } else {
      url.searchParams.set("group", group);
      if (group === "office" && company !== "all") {
        url.searchParams.set("company", company);
      } else {
        url.searchParams.delete("company");
      }
    }
    window.history.replaceState({}, "", url.toString());
    if (emit) {
      window.dispatchEvent(new Event(URL_EVENT));
    }
  } catch {
    // Ignore URL update errors in non-standard environments.
  }
}

function subscribeUrlSearch(callback: () => void) {
  const onExternalFilter = (event: Event) => {
    const custom = event as CustomEvent<{
      group?: ProjectGroupId | "all";
      company?: CompanyId | "all";
    }>;
    updateUrlParams(
      custom.detail?.group ?? "all",
      custom.detail?.company ?? "all",
      false
    );
    callback();
  };

  window.addEventListener("popstate", callback);
  window.addEventListener(URL_EVENT, callback);
  window.addEventListener("portfolio:filter", onExternalFilter);

  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(URL_EVENT, callback);
    window.removeEventListener("portfolio:filter", onExternalFilter);
  };
}

function GroupSectionHeader({
  groupMeta,
  language,
}: {
  groupMeta: GroupMeta;
  language: Language;
}) {
  return (
    <div className="mb-6 flex flex-col items-start justify-between gap-2 border-b border-[#d2d2d7] pb-4 text-left dark:border-white/15 sm:flex-row sm:items-end">
      <div>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
          {groupMeta.label[language]}
        </h3>
        <p className="mt-1 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
          {groupMeta.description[language]}
        </p>
      </div>
    </div>
  );
}

function ProjectCollection({
  projects,
  language,
  headingLevel,
  onSelect,
}: {
  projects: ProjectItem[];
  language: Language;
  headingLevel: "h4" | "h5";
  onSelect: (project: ProjectItem) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const copy = profileData[language].projectsSection;

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el || typeof el.scrollBy !== "function") return;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * 350,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  if (projects.length <= 2) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            language={language}
            headingLevel={headingLevel}
            index={idx}
            fullWidthGrid
            onSelect={onSelect}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            language={language}
            headingLevel={headingLevel}
            index={idx}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className="flex justify-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          aria-label={copy.prevLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-colors hover:bg-[#dcdce3] dark:bg-[#222226] dark:text-[#f5f5f7] dark:hover:bg-[#2c2c32]"
        >
          <CaretLeft size={16} weight="bold" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollTrack(1)}
          aria-label={copy.nextLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-colors hover:bg-[#dcdce3] dark:bg-[#222226] dark:text-[#f5f5f7] dark:hover:bg-[#2c2c32]"
        >
          <CaretRight size={16} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PortfolioExplorer() {
  const { language } = useLanguage();
  const sectionCopy = profileData[language].projectsSection;

  const rawSearch = useSyncExternalStore(
    subscribeUrlSearch,
    () => window.location.search,
    () => ""
  );

  const { selectedGroup, selectedCompany } = useMemo(() => {
    const params = new URLSearchParams(rawSearch);
    const groupParam = params.get("group");
    const companyParam = params.get("company");

    const group: ProjectGroupId | "all" = isValidGroup(groupParam)
      ? groupParam
      : "all";
    const company: CompanyId | "all" =
      group === "office" && isValidCompany(companyParam) ? companyParam : "all";

    return { selectedGroup: group, selectedCompany: company };
  }, [rawSearch]);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const clearOnJump = () => setSearchQuery("");
    const openFromShowcase = (event: Event) => {
      const custom = event as CustomEvent<ProjectItem>;
      if (custom.detail) setActiveProject(custom.detail);
    };

    window.addEventListener("portfolio:filter", clearOnJump);
    window.addEventListener("portfolio:open", openFromShowcase);
    return () => {
      window.removeEventListener("portfolio:filter", clearOnJump);
      window.removeEventListener("portfolio:open", openFromShowcase);
    };
  }, []);

  const handleGroupChange = (group: ProjectGroupId | "all") => {
    const nextCompany = group === "office" ? selectedCompany : "all";
    updateUrlParams(group, nextCompany);
  };

  const handleCompanyChange = (company: CompanyId | "all") => {
    updateUrlParams("office", company);
  };

  const resetFilters = () => {
    setSearchQuery("");
    updateUrlParams("all", "all");
  };

  const groupCounts = useMemo(() => getGroupCounts(projectsData), []);
  const companyCounts = useMemo(() => getCompanyCounts(projectsData), []);

  const filteredProjects = useMemo(
    () =>
      filterProjects(projectsData, {
        group: selectedGroup,
        company: selectedCompany,
        query: searchQuery,
      }),
    [selectedGroup, selectedCompany, searchQuery]
  );

  const officeBuckets = useMemo(
    () => groupOfficeProjectsByCompany(filteredProjects),
    [filteredProjects]
  );

  const renderGroupSection = (groupId: ProjectGroupId) => {
    const groupMeta = projectGroups.find((g) => g.id === groupId);
    const items = filteredProjects.filter((p) => p.group === groupId);
    if (!groupMeta || items.length === 0) return null;

    if (groupId === "office") {
      return (
        <div key={groupId} className="space-y-8">
          <GroupSectionHeader groupMeta={groupMeta} language={language} />

          <div className="space-y-12">
            {officeBuckets.map(({ company, projects }) => (
              <div key={company.id} className="space-y-4 text-left">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {company.name}
                    </h4>
                    <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                      {company.role[language]}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                    {company.period}
                  </span>
                </div>

                <ProjectCollection
                  projects={projects}
                  language={language}
                  headingLevel="h5"
                  onSelect={setActiveProject}
                />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (groupId === "personal_rd") {
      const subOrder: PersonalSubgroupId[] = [
        "ai_tooling",
        "apps_ml",
        "legacy_learning",
      ];
      return (
        <div key={groupId} className="space-y-8">
          <GroupSectionHeader groupMeta={groupMeta} language={language} />

          <div className="space-y-10">
            {subOrder.map((subId) => {
              const subItems = items.filter((p) => p.personalSubgroup === subId);
              if (subItems.length === 0) return null;
              return (
                <div key={subId} className="space-y-4 text-left">
                  <h4 className="font-display text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                    {PERSONAL_SUBGROUP_LABELS[subId][language]}
                  </h4>
                  <ProjectCollection
                    projects={subItems}
                    language={language}
                    headingLevel="h5"
                    onSelect={setActiveProject}
                  />
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div key={groupId} className="space-y-4 text-left">
        <GroupSectionHeader groupMeta={groupMeta} language={language} />
        <ProjectCollection
          projects={items}
          language={language}
          headingLevel="h4"
          onSelect={setActiveProject}
        />
      </div>
    );
  };

  const visibleGroupOrder: ProjectGroupId[] =
    selectedGroup === "all"
      ? ["own_products", "office", "personal_rd", "freelance"]
      : [selectedGroup];

  return (
    <section
      id="projects"
      className="bg-[#f5f5f7] px-5 pt-24 pb-24 text-[#1d1d1f] dark:bg-[#0c0c0e] dark:text-[#f5f5f7]"
    >
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-10 text-center">
          <h2 className="font-display text-[2.2rem] font-semibold tracking-[-0.025em] sm:text-[3.5rem]">
            {sectionCopy.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[44ch] text-base leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] sm:text-xl">
            {sectionCopy.subtitle}
          </p>
        </div>

        <div className="mb-12 space-y-5">
          <div className="flex flex-col items-center gap-4">
            <div
              role="group"
              aria-label={sectionCopy.eyebrow}
              className="flex flex-wrap justify-center gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedGroup === "all"}
                onClick={() => handleGroupChange("all")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  selectedGroup === "all"
                    ? "bg-[#1d1d1f] text-white dark:bg-[#f5f5f7] dark:text-[#1d1d1f]"
                    : "bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce3] dark:bg-[#1f1f24] dark:text-[#f5f5f7] dark:hover:bg-[#2a2a30]"
                }`}
              >
                <span>{sectionCopy.allGroupsLabel}</span>
                <span className="font-mono text-[12px]">
                  {groupCounts.all}
                </span>
              </button>

              {projectGroups.map((group) => {
                const active = selectedGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleGroupChange(group.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-[#1d1d1f] text-white dark:bg-[#f5f5f7] dark:text-[#1d1d1f]"
                        : "bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce3] dark:bg-[#1f1f24] dark:text-[#f5f5f7] dark:hover:bg-[#2a2a30]"
                    }`}
                  >
                    <span>{group.label[language]}</span>
                    <span className="font-mono text-[12px]">
                      {groupCounts[group.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <label htmlFor="portfolio-search" className="sr-only">
                {sectionCopy.searchPlaceholder}
              </label>
              <MagnifyingGlass
                size={15}
                weight="bold"
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e6e73] dark:text-[#a1a1a6]"
              />
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={sectionCopy.searchPlaceholder}
                className="h-10 w-full rounded-full border border-black/10 bg-white pl-10 pr-10 text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus-visible:outline-2 focus-visible:outline-[#0071e3] dark:border-white/15 dark:bg-[#161618] dark:text-[#f5f5f7] dark:placeholder:text-[#a1a1a6] dark:focus-visible:outline-[#2997ff]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={sectionCopy.clearSearchLabel}
                  className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-white"
                >
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {selectedGroup === "office" ? (
            <div
              role="group"
              aria-label={sectionCopy.companyFilterLabel}
              className="flex flex-wrap justify-center gap-2 rounded-2xl bg-white/80 p-3 dark:bg-[#161618]"
            >
              <button
                type="button"
                aria-pressed={selectedCompany === "all"}
                onClick={() => handleCompanyChange("all")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCompany === "all"
                    ? "bg-[#0071e3] text-white"
                    : "bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce3] dark:bg-[#222226] dark:text-[#f5f5f7]"
                }`}
              >
                <span>{sectionCopy.allCompaniesLabel}</span>
                <span className="font-mono text-[11px]">
                  {companyCounts.all}
                </span>
              </button>

              {companyDirectory.map((company) => {
                const active = selectedCompany === company.id;
                return (
                  <button
                    key={company.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCompanyChange(company.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#0071e3] text-white"
                        : "bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce3] dark:bg-[#222226] dark:text-[#f5f5f7]"
                    }`}
                  >
                    <span>{company.name}</span>
                    <span className="font-mono text-[11px]">
                      {companyCounts[company.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-[28px] bg-white px-6 py-16 text-center dark:bg-[#161618]">
            <h3 className="font-display text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              {sectionCopy.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
              {sectionCopy.emptyBody}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center rounded-full bg-[#0071e3] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0077ed]"
            >
              {sectionCopy.resetFilter}
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {visibleGroupOrder.map((groupId) => renderGroupSection(groupId))}
          </div>
        )}
      </div>

      <ProjectModal
        key={activeProject?.id ?? "closed"}
        project={activeProject}
        language={language}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
