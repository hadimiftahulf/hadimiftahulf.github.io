"use client";

import React from "react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/components/providers/language-provider";

export function ContactSection() {
  const { language } = useLanguage();
  const copy = profileData[language].contactSection;
  const quickLinks = copy.channels.filter((c) => c.kind !== "email");

  return (
    <section
      id="contact"
      className="bg-[#f5f5f7] px-6 pt-28 pb-16 text-center text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]"
    >
      <div className="mx-auto max-w-[900px]">
        <h2 className="font-display text-[2.8rem] font-semibold tracking-[-0.03em] leading-[1.05] text-[#1d1d1f] dark:text-[#f5f5f7] sm:text-[5rem]">
          {copy.title}
        </h2>

        <p className="mx-auto mt-4 mb-8 max-w-[34ch] text-lg leading-snug text-[#6e6e73] dark:text-[#a1a1a6] sm:text-[1.45rem]">
          {copy.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={profileData.socials.email}
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#0071e3] px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#0077ed] active:scale-[0.98]"
          >
            {profileData[language].nav.contactCta}
          </a>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[15px]">
            {quickLinks.map((channel) => {
              const isExternal = channel.href.startsWith("http");
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={
                    isExternal || channel.kind === "cv" ? "_blank" : undefined
                  }
                  rel={
                    isExternal || channel.kind === "cv"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex min-h-7 items-center px-1.5 py-1 text-[#0066cc] hover:underline dark:text-[#2997ff]"
                >
                  {channel.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
