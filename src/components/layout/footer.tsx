"use client";

import React from "react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/components/providers/language-provider";

export function Footer() {
  const { language } = useLanguage();
  const footer = profileData[language].footer;

  return (
    <footer className="border-t border-black/10 bg-[#f5f5f7] py-10 text-center text-xs text-[#6e6e73] dark:border-white/10 dark:bg-black dark:text-[#a1a1a6]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-3 px-6 sm:flex-row">
        <p>{footer.rights}</p>
        <p>{footer.availability}</p>
      </div>
    </footer>
  );
}
