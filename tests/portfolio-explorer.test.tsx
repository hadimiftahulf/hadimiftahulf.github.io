import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/providers/language-provider";
import { PortfolioExplorer } from "@/components/sections/portfolio-explorer";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { TechStack } from "@/components/sections/tech-stack";
import { FlyShowcase } from "@/components/sections/fly-showcase";
import { BentoTiles } from "@/components/sections/bento-tiles";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { profileData } from "@/data/profile";

describe("PortfolioExplorer, ExperienceTimeline & Navbar interactions (AC-3, AC-4, AC-5)", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/");
    window.localStorage.clear();
  });

  it("hydrates group and company state from URL query params and syncs filter clicks", () => {
    window.history.replaceState({}, "", "/?group=office&company=hillir");

    render(
      <LanguageProvider initialLanguage="en">
        <PortfolioExplorer />
      </LanguageProvider>
    );

    expect(
      screen.getByRole("group", { name: "Company Filter" })
    ).toBeInTheDocument();
    expect(screen.getByText("Verix Operations Dashboard")).toBeInTheDocument();
    expect(
      screen.queryByText("Tekmira Silapi Platform & Modules")
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /All Companies/i }));
    expect(window.location.search).toBe("?group=office");
    expect(
      screen.getByText("Tekmira Silapi Platform & Modules")
    ).toBeInTheDocument();
  });

  it("opens modal, cycles screenshots, traps Tab focus, and restores trigger focus on Escape", () => {
    render(
      <LanguageProvider initialLanguage="en">
        <div id="app-shell">
          <PortfolioExplorer />
        </div>
      </LanguageProvider>
    );

    const card = screen
      .getByText("Creator Studio v2 (Affiliate Studio)")
      .closest("article");
    expect(card).not.toBeNull();

    const inspectBtn = within(card!).getByRole("button", { name: /Inspect/i });
    inspectBtn.focus();
    fireEvent.click(inspectBtn);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(document.getElementById("app-shell")).toHaveAttribute(
      "aria-hidden",
      "true"
    );

    const closeBtn = within(dialog).getByRole("button", {
      name: /Close dialog/i,
    });
    expect(document.activeElement).toBe(closeBtn);

    const nextBtn = within(dialog).getByRole("button", {
      name: /Next screenshot/i,
    });
    expect(within(dialog).getByText("1 / 4")).toBeInTheDocument();
    fireEvent.click(nextBtn);
    expect(within(dialog).getByText("2 / 4")).toBeInTheDocument();

    const prevBtn = within(dialog).getByRole("button", {
      name: /Previous screenshot/i,
    });
    fireEvent.click(prevBtn);
    expect(within(dialog).getByText("1 / 4")).toBeInTheDocument();

    const linkBtn = within(dialog).getByRole("link", {
      name: /Release Assets/i,
    });
    linkBtn.focus();
    fireEvent.keyDown(window, { key: "Tab" });
    expect(document.activeElement).toBe(closeBtn);

    fireEvent.keyDown(window, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(linkBtn);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.activeElement).toBe(inspectBtn);
    expect(document.getElementById("app-shell")).not.toHaveAttribute(
      "aria-hidden"
    );
  });

  it("switches language cleanly between EN and ID and updates html lang attribute", () => {
    render(
      <LanguageProvider initialLanguage="en">
        <Navbar />
        <PortfolioExplorer />
      </LanguageProvider>
    );

    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByText("All work.")).toBeInTheDocument();

    const langBtn = screen.getByRole("button", {
      name: /Switch language to Indonesian/i,
    });
    fireEvent.click(langBtn);

    expect(document.documentElement.lang).toBe("id");
    expect(screen.getByText("Semua karya.")).toBeInTheDocument();
    expect(screen.getAllByText("Privat").length).toBeGreaterThan(0);
  });

  it("jumps from ExperienceTimeline to company filter and clears active search query", () => {
    render(
      <LanguageProvider initialLanguage="en">
        <PortfolioExplorer />
        <ExperienceTimeline />
      </LanguageProvider>
    );

    const searchInput = screen.getByLabelText(/Search projects or stack/i);
    fireEvent.change(searchInput, { target: { value: "zzzznonexistent" } });
    expect(screen.getByText("No matching projects found")).toBeInTheDocument();

    const filterBtns = screen.getAllByRole("button", {
      name: /Filter projects/i,
    });
    fireEvent.click(filterBtns[0]);

    expect((searchInput as HTMLInputElement).value).toBe("");
    expect(window.location.search).toBe("?group=office&company=hillir");
    expect(screen.getByText("Verix Operations Dashboard")).toBeInTheDocument();
  });

  it("closes mobile drawer on Escape and returns focus to toggle button", async () => {
    render(
      <LanguageProvider initialLanguage="en">
        <Navbar />
      </LanguageProvider>
    );

    const toggleBtn = screen.getByRole("button", { name: /Open menu/i });
    fireEvent.click(toggleBtn);
    expect(
      screen.getByRole("navigation", { name: /Mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(toggleBtn);
    await waitFor(() => {
      expect(
        screen.queryByRole("navigation", { name: /Mobile navigation/i })
      ).not.toBeInTheDocument();
    });
  });

  it("renders Hero heading, TechStack spec rows, FlyShowcase, and opens ProjectModal from BentoTiles", () => {
    render(
      <LanguageProvider initialLanguage="en">
        <div id="app-shell">
          <Hero />
          <TechStack />
          <FlyShowcase />
          <BentoTiles />
          <PortfolioExplorer />
        </div>
      </LanguageProvider>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveAccessibleName(profileData.en.hero.headline);

    expect(screen.getByText("Core Stack.")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    expect(screen.getByText("Flutter")).toBeInTheDocument();

    const viewArchBtns = screen.getAllByRole("button", {
      name: /View architecture/i,
    });
    expect(viewArchBtns).toHaveLength(3);
    fireEvent.click(viewArchBtns[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(
      within(dialog).getByText("Trackie (Agentic Project Management & MCP)")
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const flySection = screen.getByLabelText("Featured works showcase");
    const verixFlyBtn = within(flySection).getByRole("button", {
      name: /Verix Operations Dashboard/i,
    });
    const verixArticle = verixFlyBtn.closest("article");
    expect(verixArticle).not.toBeNull();
    const initialVerixTransform = verixArticle!.style.transform;

    verixFlyBtn.focus();
    fireEvent.click(verixFlyBtn);
    const flyModal = screen.getByRole("dialog");
    expect(within(flyModal).getByText("Verix Operations Dashboard")).toBeInTheDocument();
    fireEvent.click(within(flyModal).getByRole("button", { name: /Close dialog/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.activeElement).toBe(verixFlyBtn);
    expect(verixArticle!.style.transform).toBe(initialVerixTransform);

    expect(
      screen.getAllByRole("button", { name: /^Prev$/i }).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("button", { name: /^Next$/i }).length
    ).toBeGreaterThan(0);
  });
});
