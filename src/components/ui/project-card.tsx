"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, LockSimple } from "@phosphor-icons/react";
import { profileData, type Language } from "@/data/profile";
import {
  companyDirectory,
  projectGroups,
  type ProjectItem,
} from "@/data/projects";

const CARD_PALETTES = [
  "#2448c2",
  "#0d6e4f",
  "#91285c",
  "#a64912",
  "#4c3ab0",
  "#0c6878",
];

interface ProjectCardProps {
  project: ProjectItem;
  language: Language;
  onSelect: (project: ProjectItem) => void;
  headingLevel?: "h4" | "h5";
  index?: number;
  fullWidthGrid?: boolean;
}

export function ProjectCard({
  project,
  language,
  onSelect,
  headingLevel = "h4",
  index = 0,
  fullWidthGrid = false,
}: ProjectCardProps) {
  const sectionCopy = profileData[language].projectsSection;
  const groupLabel =
    projectGroups.find((g) => g.id === project.group)?.label[language] ?? "";
  const companyLabel = project.companyId
    ? companyDirectory.find((c) => c.id === project.companyId)?.name
    : undefined;

  const originText = companyLabel || groupLabel;
  const coverImage = project.images[0];
  const HeadingTag = headingLevel;
  const baseColor = CARD_PALETTES[index % CARD_PALETTES.length];

  return (
    <article
      style={{
        background: `linear-gradient(170deg, ${baseColor}, #070709 128%)`,
      }}
      className={`group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[28px] p-7 text-left text-white shadow-[0_14px_34px_-18px_rgba(0,0,0,0.45)] ${
        fullWidthGrid
          ? "w-full"
          : "w-[min(318px,84vw)] shrink-0 snap-start sm:w-[318px]"
      }`}
    >
      {coverImage ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={coverImage}
            alt=""
            fill
            sizes="(min-width: 768px) 340px, 85vw"
            className="object-cover opacity-25 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
          />
          <div
            style={{
              background: `linear-gradient(180deg, rgba(7,7,10,0.52) 0%, rgba(7,7,10,0.72) 50%, rgba(7,7,10,0.94) 100%)`,
            }}
            className="absolute inset-0"
          />
        </div>
      ) : null}

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/85">
          <span className="font-mono font-medium tracking-wide">
            {originText}
          </span>
          <div className="flex items-center gap-2">
            {project.privacy === "nda_summary" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 font-mono text-[11px] text-white">
                <LockSimple size={11} weight="bold" aria-hidden="true" />
                <span>{sectionCopy.privateBadge}</span>
              </span>
            ) : null}
            <span className="font-mono text-white/80">{project.year}</span>
          </div>
        </div>

        <HeadingTag className="font-display mt-3 text-[1.45rem] font-semibold leading-snug tracking-tight text-white">
          {project.title}
        </HeadingTag>

        <p className="mt-1 text-xs font-medium text-white/75">
          {project.role[language]}
        </p>

        <p className="mt-3.5 line-clamp-4 text-[14px] leading-relaxed text-white/90">
          {project.summary[language]}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex items-end justify-between gap-3 border-t border-white/15 pt-4">
        <p className="line-clamp-2 font-mono text-[11px] leading-relaxed text-white/80">
          {project.stack.slice(0, 4).join(" · ")}
        </p>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1d1d1f] transition-colors hover:bg-white/90 active:scale-[0.97]"
        >
          <span>{sectionCopy.viewDetails}</span>
          <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
