"use client";

import React, { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  LockSimple,
  X,
} from "@phosphor-icons/react";
import { TechIcon } from "@/components/ui/tech-icon";
import { profileData, type Language } from "@/data/profile";
import { useAccessibleModal } from "@/lib/use-accessible-modal";
import {
  companyDirectory,
  projectGroups,
  type ProjectItem,
} from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  language: Language;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function ProjectModal({
  project,
  language,
  onClose,
}: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const imageCount = project?.images.length ?? 0;
  const handleArrow = useCallback(
    (dir: "prev" | "next") => {
      if (imageCount <= 1) return;
      setImageIndex((prev) =>
        dir === "next"
          ? (prev + 1) % imageCount
          : (prev - 1 + imageCount) % imageCount
      );
    },
    [imageCount]
  );

  useAccessibleModal(
    Boolean(project),
    onClose,
    dialogRef,
    closeButtonRef,
    handleArrow
  );

  if (!project || !isClient) return null;

  const sectionCopy = profileData[language].projectsSection;
  const groupLabel =
    projectGroups.find((g) => g.id === project.group)?.label[language] ?? "";
  const companyLabel = project.companyId
    ? companyDirectory.find((c) => c.id === project.companyId)?.name
    : undefined;

  const images = project.images;
  const currentImage = images[imageIndex];

  const modalContent = (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={
          reduceMotion
            ? false
            : { opacity: 0, transform: "scale(0.96) translateY(8px)" }
        }
        animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-black/10 bg-white shadow-2xl dark:border-white/15 dark:bg-[#161618]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-black/10 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#161618]/95">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium text-[#0066cc] dark:text-[#2997ff]">
              {companyLabel ? `${groupLabel} / ${companyLabel}` : groupLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-display mt-1 text-lg font-semibold leading-snug text-[#1d1d1f] dark:text-[#f5f5f7]"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={sectionCopy.closeDialogLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/15 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {currentImage ? (
          <div className="border-b border-zinc-200/80 bg-zinc-100 dark:border-white/[0.08] dark:bg-zinc-950">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={currentImage}
                alt={`${project.title} screenshot ${imageIndex + 1}`}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-contain"
              />
            </div>
            {images.length > 1 ? (
              <div className="flex items-center justify-between border-t border-zinc-200/80 bg-zinc-50 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#090B10]">
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex(
                      (prev) => (prev - 1 + images.length) % images.length
                    )
                  }
                  aria-label={sectionCopy.prevScreenshotLabel}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200"
                >
                  <CaretLeft size={14} weight="bold" aria-hidden="true" />
                  <span>{sectionCopy.prevLabel}</span>
                </button>
                <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                  {imageIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex((prev) => (prev + 1) % images.length)
                  }
                  aria-label={sectionCopy.nextScreenshotLabel}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200"
                >
                  <span>{sectionCopy.nextLabel}</span>
                  <CaretRight size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono dark:border-white/10 dark:bg-white/[0.04]">
              {project.year}
            </span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              {project.role[language]}
            </span>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {sectionCopy.overviewHeading}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.summary[language]}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {sectionCopy.architectureHeading}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.architectureNote[language]}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-800 dark:border-cyan-400/15 dark:bg-white/[0.05] dark:text-slate-200"
                >
                  <TechIcon name={tech} size={13} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-5 dark:border-white/[0.08]">
            {project.privacy === "nda_summary" ? (
              <p className="inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <LockSimple size={14} weight="bold" aria-hidden="true" />
                <span>{sectionCopy.ndaNote}</span>
              </p>
            ) : (
              <span />
            )}

            {project.publicUrl ? (
              <a
                href={project.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0071e3] py-1.5 pl-4 pr-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0077ed]"
              >
                <span>
                  {project.publicUrlLabel?.[language] ??
                    sectionCopy.openLinkLabel}
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </span>
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return createPortal(modalContent, document.body);
}
