"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { projectsData, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/components/providers/language-provider";

interface TileConfig {
  projectId: string;
  subtitleEn: string;
  subtitleId: string;
  accentColor: string;
  isFeaturedBand: boolean;
  fullSpan?: boolean;
  imageIndex: number;
}

const TILE_CONFIGS: TileConfig[] = [
  {
    projectId: "hillir-trackie",
    subtitleEn: "Shape Up project platform with Kanban, Hill Charts, Go API, and 18-tool MCP server.",
    subtitleId: "Platform manajemen proyek Shape Up dengan Kanban, Hill Chart, Go API, dan server MCP.",
    accentColor: "#4c3ab0",
    isFeaturedBand: true,
    fullSpan: true,
    imageIndex: 2,
  },
  {
    projectId: "hillir-verix",
    subtitleEn: "Full-stack ad performance dashboard and client workflow hub.",
    subtitleId: "Dasbor performa iklan dan koordinasi operasional klien.",
    accentColor: "#1e1b4b",
    isFeaturedBand: false,
    imageIndex: 0,
  },
  {
    projectId: "creator-studio",
    subtitleEn: "Cross-platform desktop AI studio with Gemini TTS and auto-reframe.",
    subtitleId: "Studio klip dan render konten desktop dengan AI Gemini TTS.",
    accentColor: "#1d3fbb",
    isFeaturedBand: false,
    imageIndex: 0,
  },
];

interface ResolvedTile extends TileConfig {
  project: ProjectItem;
  imgSrc: string;
}

function BentoTileCard({
  tile,
  language,
  reduceMotion,
  onSelect,
}: {
  tile: ResolvedTile;
  language: "en" | "id";
  reduceMotion: boolean | null;
  onSelect: (project: ProjectItem) => void;
}) {
  const tileRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: tileRef,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.76, 1]);

  const subtitle = language === "en" ? tile.subtitleEn : tile.subtitleId;
  const inspectLabel =
    language === "en" ? "View architecture" : "Lihat arsitektur";

  return (
    <div
      ref={tileRef}
      className={`flex flex-col justify-between overflow-hidden rounded-[28px] px-6 pt-16 text-center ${
        tile.fullSpan ? "md:col-span-2" : ""
      } ${
        tile.isFeaturedBand
          ? "bg-[#1d1d1f] text-[#f5f5f7] dark:bg-[#111114]"
          : "bg-[#f5f5f7] text-[#1d1d1f] dark:bg-[#161618] dark:text-[#f5f5f7]"
      }`}
    >
      <div>
        <h2 className="font-display text-[2rem] font-semibold tracking-tight sm:text-[2.85rem]">
          {tile.project.title}
        </h2>
        <p
          className={`mx-auto mt-3 mb-4 max-w-[34ch] text-base leading-snug sm:text-xl ${
            tile.isFeaturedBand
              ? "text-[#c7c7cc]"
              : "text-[#6e6e73] dark:text-[#a1a1a6]"
          }`}
        >
          {subtitle}
        </p>
        <button
          type="button"
          onClick={() => onSelect(tile.project)}
          className={`inline-flex min-h-7 items-center px-3 py-1 text-sm font-medium hover:underline ${
            tile.isFeaturedBand
              ? "text-[#40a9ff]"
              : "text-[#0066cc] dark:text-[#2997ff]"
          }`}
        >
          {inspectLabel}
        </button>
      </div>

      <motion.div
        style={
          reduceMotion
            ? { backgroundColor: tile.accentColor }
            : {
                backgroundColor: tile.accentColor,
                scale,
                transformOrigin: "bottom center",
              }
        }
        className={`relative mx-auto mt-10 w-full max-w-[980px] overflow-hidden rounded-t-[20px] shadow-[0_-10px_60px_-20px_rgba(0,0,0,0.35)] will-change-transform ${
          tile.fullSpan ? "aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        {tile.imgSrc ? (
          <Image
            src={tile.imgSrc}
            alt={`${tile.project.title} showcase preview`}
            fill
            loading="eager"
            sizes={
              tile.fullSpan
                ? "(min-width: 1024px) 980px, 100vw"
                : "(min-width: 768px) 48vw, 100vw"
            }
            className="object-cover object-top"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

export function BentoTiles() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();

  const tiles: ResolvedTile[] = TILE_CONFIGS.map((cfg) => {
    const project = projectsData.find((p) => p.id === cfg.projectId);
    if (!project) return null;
    const imgSrc = project.images[cfg.imageIndex] ?? project.images[0] ?? "";
    return { ...cfg, project, imgSrc };
  }).filter((t): t is ResolvedTile => Boolean(t));

  const openProjectModal = (project: ProjectItem) => {
    window.dispatchEvent(new CustomEvent("portfolio:open", { detail: project }));
  };

  return (
    <section
      aria-label={language === "en" ? "Product highlights" : "Sorotan produk"}
      className="bg-white px-3 pb-3 dark:bg-black"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {tiles.map((tile) => (
          <BentoTileCard
            key={tile.project.id}
            tile={tile}
            language={language}
            reduceMotion={reduceMotion}
            onSelect={openProjectModal}
          />
        ))}
      </div>
    </section>
  );
}
