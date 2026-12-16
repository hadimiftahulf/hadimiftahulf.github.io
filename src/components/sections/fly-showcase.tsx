"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projectsData, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/components/providers/language-provider";

interface FlySpec {
  projectId: string;
  imageIndex: number;
  bgColor: string;
  captionEn: string;
  captionId: string;
}

const FLY_ITEMS: FlySpec[] = [
  {
    projectId: "creator-studio",
    imageIndex: 1,
    bgColor: "#2448c2",
    captionEn: "Desktop AI video clipping and multi-OS render studio.",
    captionId: "Studio video AI lintas OS untuk klip dan konten cepat.",
  },
  {
    projectId: "hillir-verix",
    imageIndex: 0,
    bgColor: "#312468",
    captionEn: "Agentic workflow orchestration and ad-ops command center.",
    captionId: "Pusat komando workflow agentic dan operasional iklan terpusat.",
  },
  {
    projectId: "petualangan-pintar",
    imageIndex: 2,
    bgColor: "#1b7a43",
    captionEn: "Offline 2.5D isometric learning worlds built with Flutter.",
    captionId: "Dunia belajar anak isometrik 2.5D yang berjalan penuh offline.",
  },
  {
    projectId: "hillir-trackie",
    imageIndex: 1,
    bgColor: "#4c3ab0",
    captionEn: "Shape Up project management with Kanban, Hill Charts, Go API, and MCP.",
    captionId: "Manajemen proyek Shape Up dengan Kanban, Hill Chart, backend Go, dan MCP.",
  },
  {
    projectId: "hillir-creative-studio",
    imageIndex: 0,
    bgColor: "#3d2f87",
    captionEn: "Real-time Carousel & Ad Studio canvas editor with Gemini AI copy.",
    captionId: "Editor visual Carousel & Ad Studio real-time berbasis AI Gemini.",
  },
];

interface ResolvedFlyItem extends FlySpec {
  project: ProjectItem;
  imgSrc: string;
}

function FlyCard({
  item,
  index,
  total,
  scrollYProgress,
  reduceMotion,
  isFocused,
  onFocusCard,
  onBlurCard,
  onSelect,
  language,
}: {
  item: ResolvedFlyItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  reduceMotion: boolean | null;
  isFocused: boolean;
  onFocusCard: (index: number) => void;
  onBlurCard: () => void;
  onSelect: (project: ProjectItem) => void;
  language: "en" | "id";
}) {
  const span = Math.max(total - 1, 1);

  const transform = useTransform(scrollYProgress, (p) => {
    const d = index - p * span;
    const side = index % 2 === 1 ? 1 : -1;
    const m = Math.min(Math.abs(d), 1.5);
    const tx = (side * m).toFixed(4);
    const tz = Math.round(-d * (d < 0 ? 500 : 1100));
    const ry = (-side * Math.min(m, 1) * 28).toFixed(2);
    return `translate3d(-50%, -50%, 0) translate3d(calc(${tx} * var(--fly-shift, 34vw)), 0, ${tz}px) rotateY(${ry}deg)`;
  });

  const opacity = useTransform(scrollYProgress, (p) => {
    const d = index - p * span;
    return Math.max(0, Math.min(1, d < 0 ? 1 + d * 4 : 1 - (d - 0.2) * 0.6));
  });

  const caption = language === "en" ? item.captionEn : item.captionId;

  const focusedTransform =
    "translate3d(-50%, -50%, 0) translate3d(0, 0, 0) rotateY(0deg)";

  return (
    <motion.article
      style={
        reduceMotion
          ? undefined
          : isFocused
          ? {
              transform: focusedTransform,
              opacity: 1,
              zIndex: 200,
            }
          : {
              transform,
              opacity,
              zIndex: 100 - index,
            }
      }
      className={
        reduceMotion
          ? "mx-auto w-full max-w-[680px] text-center"
          : "absolute left-1/2 top-1/2 w-[min(680px,84vw)] text-center will-change-transform [--fly-shift:20vw] md:[--fly-shift:34vw]"
      }
    >
      <button
        type="button"
        onFocus={() => onFocusCard(index)}
        onBlur={onBlurCard}
        onClick={() => onSelect(item.project)}
        aria-label={`${item.project.title} - ${caption}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] text-left shadow-[0_32px_70px_-18px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-[#0071e3] dark:shadow-[0_40px_80px_rgba(0,0,0,0.85)] dark:focus-visible:outline-[#2997ff]"
        style={{ backgroundColor: item.bgColor }}
      >
        {item.imgSrc ? (
          <Image
            src={item.imgSrc}
            alt={`${item.project.title} preview`}
            fill
            loading="eager"
            sizes="(min-width: 768px) 680px, 86vw"
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
          />
        ) : null}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-14">
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/90">
            {item.project.year}
          </p>
          <p className="font-display mt-0.5 text-xl font-semibold text-white sm:text-2xl">
            {item.project.title}
          </p>
        </div>
      </button>

      <p className="mt-4 text-base text-[#6e6e73] dark:text-[#a1a1a6] sm:text-lg">
        {caption}
      </p>
    </motion.article>
  );
}

export function FlyShowcase() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const items: ResolvedFlyItem[] = FLY_ITEMS.map((spec) => {
    const project = projectsData.find((p) => p.id === spec.projectId);
    if (!project) return null;
    const imgSrc = project.images[spec.imageIndex] ?? project.images[0] ?? "";
    return { ...spec, project, imgSrc };
  }).filter((item): item is ResolvedFlyItem => Boolean(item));

  const openProjectModal = (project: ProjectItem) => {
    window.dispatchEvent(new CustomEvent("portfolio:open", { detail: project }));
  };

  return (
    <section
      ref={containerRef}
      id="fly"
      aria-label={language === "en" ? "Featured works showcase" : "Sorotan karya utama"}
      className={`mb-3 bg-[#f5f5f7] text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7] ${
        reduceMotion ? "h-auto py-14" : "h-[440vh]"
      }`}
    >
      <div
        className={
          reduceMotion
            ? "mx-auto max-w-4xl space-y-12 px-6"
            : "sticky top-0 h-screen h-[100svh] overflow-hidden [perspective:900px]"
        }
      >
        {items.map((item, i) => (
          <FlyCard
            key={item.project.id}
            item={item}
            index={i}
            total={items.length}
            scrollYProgress={scrollYProgress}
            reduceMotion={reduceMotion}
            isFocused={focusedIndex === i}
            onFocusCard={setFocusedIndex}
            onBlurCard={() => setFocusedIndex(null)}
            onSelect={openProjectModal}
            language={language}
          />
        ))}
      </div>
    </section>
  );
}
