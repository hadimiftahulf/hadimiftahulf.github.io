"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { List, Moon, Sun, Translate, X } from "@phosphor-icons/react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/components/providers/language-provider";

const emptySubscribe = () => () => {};

export function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const copy = profileData[language].nav;

  const navLinks = [
    { href: "#stack", label: copy.capabilities },
    { href: "#projects", label: copy.projects },
    { href: "#experience", label: copy.experience },
    { href: "#contact", label: copy.contactCta },
  ];

  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#fbfbfdcc] backdrop-blur-xl backdrop-saturate-180 dark:border-white/10 dark:bg-[#161617cc]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[#0071E3] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {copy.skipToContent}
      </a>

      <div className="mx-auto flex h-12 max-w-[1040px] items-center justify-between px-5 sm:px-6">
        <a
          href="#overview"
          className="text-[14px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]"
        >
          {profileData.shortName}
        </a>

        <div className="flex items-center gap-6">
          <nav
            aria-label={copy.primaryNavLabel}
            className="hidden items-center gap-7 text-[13px] md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-7 items-center py-1 text-[#1d1d1f]/85 transition-colors hover:text-[#0066cc] dark:text-[#f5f5f7]/85 dark:hover:text-[#2997ff]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={copy.switchLanguageLabel}
              className="inline-flex h-7 items-center gap-1 rounded-full border border-black/15 px-2.5 font-mono text-[11px] font-medium text-[#1d1d1f] transition-colors hover:border-black/30 dark:border-white/20 dark:text-[#f5f5f7] dark:hover:border-white/40"
            >
              <Translate size={13} weight="bold" aria-hidden="true" />
              <span>{language.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={
                isDark ? copy.switchToLightLabel : copy.switchToDarkLabel
              }
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/15 text-[#1d1d1f] transition-colors hover:border-black/30 dark:border-white/20 dark:text-[#f5f5f7] dark:hover:border-white/40"
            >
              {isDark ? (
                <Sun size={14} weight="bold" aria-hidden="true" />
              ) : (
                <Moon size={14} weight="bold" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? copy.closeMenuLabel : copy.openMenuLabel}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/15 text-[#1d1d1f] dark:border-white/20 dark:text-[#f5f5f7] md:hidden"
            >
              {mobileOpen ? (
                <X size={15} weight="bold" aria-hidden="true" />
              ) : (
                <List size={15} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-black/10 bg-white/95 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#161617]/95 md:hidden"
        >
          <nav aria-label={copy.mobileNavLabel} className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1d1d1f] hover:bg-black/5 dark:text-[#f5f5f7] dark:hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
