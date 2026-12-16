"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/components/providers/language-provider";
import { TechIcon } from "@/components/ui/tech-icon";

export function TechStack() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const stack = profileData[language].stackSection;

  return (
    <section
      id="stack"
      className="bg-white px-6 pt-10 pb-24 text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]"
    >
      <div className="mx-auto max-w-[1000px]">
        <h2 className="font-display mb-10 text-center text-[2.2rem] font-semibold tracking-[-0.025em] sm:text-[3.2rem]">
          {stack.title}
        </h2>

        <div>
          {stack.groups.map((group, rowIdx) => (
            <motion.div
              key={group.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, transform: "translate3d(0, 14px, 0)" }
              }
              whileInView={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: Math.min(rowIdx * 0.05, 0.2),
                ease: [0.23, 1, 0.32, 1],
              }}
              className="grid grid-cols-1 items-center gap-3 border-t border-[#d2d2d7] py-5 dark:border-white/15 sm:grid-cols-[190px_1fr] sm:gap-4"
            >
              <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                {group.title}
              </h3>

              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="flex w-[104px] flex-col items-center justify-center gap-2 rounded-[18px] bg-[#f5f5f7] px-2 py-4 text-center text-[13px] font-medium text-[#1d1d1f] transition-transform duration-200 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none dark:bg-[#161618] dark:text-[#f5f5f7]"
                  >
                    <TechIcon name={tech} size={34} />
                    <span className="leading-tight">{tech}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
