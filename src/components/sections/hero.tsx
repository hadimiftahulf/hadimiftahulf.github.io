"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/components/providers/language-provider";

export function Hero() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const localized = profileData[language];
  const hero = localized.hero;

  return (
    <section
      id="overview"
      className="bg-white text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]"
    >
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-8 px-6 pt-16 pb-14 text-center md:grid-cols-[1fr_320px] md:gap-14 md:pt-20 md:pb-20 md:text-left">
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, transform: "translate3d(0, 18px, 0)" }
          }
          animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="mb-3 text-[1.25rem] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] md:text-[1.4rem]">
            {profileData.name}
          </p>

          <h1 className="font-display text-[3.1rem] font-bold tracking-[-0.045em] leading-[1.03] text-[#1d1d1f] dark:text-[#f5f5f7] sm:text-6xl md:text-[5.25rem]">
            {hero.headline}
          </h1>

          <p className="mx-auto mt-4 mb-7 max-w-[32ch] text-[1.15rem] leading-[1.35] text-[#6e6e73] dark:text-[#a1a1a6] md:mx-0 md:text-[1.5rem]">
            {hero.subtext}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[#0071e3] px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#0077ed] active:scale-[0.98]"
            >
              {hero.primaryCta}
            </a>

            <a
              href={profileData.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center px-1 py-1 text-[15px] font-medium text-[#0066cc] transition-colors hover:underline dark:text-[#2997ff]"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, transform: "scale(0.96) translate3d(0, 16px, 0)" }
          }
          animate={{ opacity: 1, transform: "scale(1) translate3d(0, 0, 0)" }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="order-first mx-auto w-full max-w-[240px] md:order-last md:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-[#f5f5f7] shadow-[0_24px_55px_-20px_rgba(0,0,0,0.22)] dark:bg-[#161618] dark:shadow-[0_24px_55px_-20px_rgba(0,0,0,0.7)]">
            <Image
              src={profileData.portrait}
              alt={profileData.name}
              fill
              priority
              sizes="(min-width: 768px) 320px, 240px"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
