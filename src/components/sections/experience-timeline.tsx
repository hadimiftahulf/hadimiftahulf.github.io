"use client";

import React from "react";
import { educationData, experienceData } from "@/data/experience";
import { profileData } from "@/data/profile";
import type { CompanyId } from "@/data/projects";
import { useLanguage } from "@/components/providers/language-provider";

export function ExperienceTimeline() {
  const { language } = useLanguage();
  const copy = profileData[language].experienceSection;

  const jumpToCompanyProjects = (companyId: CompanyId) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:filter", {
        detail: { group: "office", company: companyId },
      })
    );
    const el = document.getElementById("projects");
    if (el && typeof el.scrollIntoView === "function") {
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="experience"
      className="bg-white px-6 py-24 text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]"
    >
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-10 md:grid-cols-[1fr_2fr] md:gap-12">
        <div className="self-start text-left md:sticky md:top-20">
          <h2 className="font-display text-[2.4rem] font-semibold tracking-[-0.025em] leading-[1.08] text-[#1d1d1f] dark:text-[#f5f5f7]">
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
            {copy.subtitle}
          </p>

          <div className="mt-8 border-t border-[#d2d2d7] pt-5 dark:border-white/15">
            <p className="font-mono text-xs uppercase tracking-wider text-[#6e6e73] dark:text-[#a1a1a6]">
              {copy.educationTitle}
            </p>
            <p className="mt-1.5 text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              {educationData.institution}
            </p>
            <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
              {educationData.degree[language]} ({educationData.period})
            </p>
          </div>
        </div>

        <div className="border-b border-[#d2d2d7] dark:border-white/15">
          {experienceData.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col border-t border-[#d2d2d7] py-6 dark:border-white/15"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[1.2rem] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {exp.role[language]}, {exp.company}
                </h3>
                <span className="font-mono text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                  {exp.period[language]}
                </span>
              </div>

              <p className="mt-1 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                {exp.location}
              </p>

              <p className="mt-2.5 text-[15px] leading-relaxed text-[#1d1d1f]/85 dark:text-[#f5f5f7]/85">
                {exp.summary[language]}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                  {exp.stack.slice(0, 5).join(" · ")}
                </p>

                <button
                  type="button"
                  onClick={() => jumpToCompanyProjects(exp.id)}
                  className="inline-flex min-h-7 items-center px-2 py-1 text-xs font-medium text-[#0066cc] hover:underline dark:text-[#2997ff]"
                >
                  {copy.filterProjectsLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
