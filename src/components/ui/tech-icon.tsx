import React from "react";
import { Code } from "@phosphor-icons/react";

interface TechIconProps {
  name: string;
  size?: number;
}

function normalizeTechKey(name: string): string {
  const lower = name.toLowerCase().trim();
  if (lower.includes("next")) return "nextjs";
  if (lower.includes("react")) return "react";
  if (lower.includes("vue")) return "vue";
  if (lower.includes("typescript")) return "ts";
  if (lower.includes("javascript")) return "js";
  if (lower.includes("tailwind")) return "tailwind";
  if (lower.includes("uikit")) return "uikit";
  if (lower.includes("ant design")) return "antd";
  if (lower === "go" || lower.includes("golang")) return "go";
  if (lower.includes("nest")) return "nestjs";
  if (lower.includes("laravel")) return "laravel";
  if (lower.includes("php")) return "php";
  if (lower.includes("node") || lower.includes("express")) return "node";
  if (lower.includes("odoo") || lower.includes("python")) return "odoo";
  if (lower.includes("rest")) return "rest";
  if (lower.includes("jwt")) return "jwt";
  if (lower.includes("postgres")) return "postgres";
  if (lower.includes("mysql") || lower.includes("mariadb")) return "mysql";
  if (lower.includes("flutter") || lower.includes("flame")) return "flutter";
  if (lower.includes("electron")) return "electron";
  if (lower.includes("git")) return "git";
  if (lower.includes("docker")) return "docker";
  if (lower.includes("vite")) return "vite";
  if (lower.includes("webpack")) return "webpack";
  if (lower.includes("gemini")) return "gemini";
  if (lower.includes("ffmpeg") || lower.includes("opencv")) return "ffmpeg";
  if (lower.includes("mcp")) return "mcp";
  if (lower.includes("redis")) return "redis";
  return "generic";
}

export function TechIcon({ name, size = 20 }: TechIconProps) {
  const key = normalizeTechKey(name);

  switch (key) {
    case "js":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="#F7DF1E" className="shrink-0 rounded-[4px]">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
        </svg>
      );
    case "ts":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <text x="12" y="16.2" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="700" fontFamily="monospace">
            TS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="12" r="2.1" fill="#00A3D9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#00A3D9" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#00A3D9" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#00A3D9" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "vue":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M2 4h4l6 10.2L18 4h4L12 21 2 4z" fill="#41B883" />
          <path d="M6.2 4h3.5L12 8.2 14.3 4h3.5L12 14.1 6.2 4z" fill="#35495E" />
        </svg>
      );
    case "nextjs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="12" r="10.5" fill="#1D1D1F" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M8.5 16.5V8l8.8 10.6" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <path d="M15.5 8v4.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "go":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <rect x="2" y="4" width="20" height="16" rx="8" fill="#00ADD8" />
          <text x="12" y="15.2" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="monospace">
            GO
          </text>
        </svg>
      );
    case "nestjs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M12 3C7.2 3 3.5 6.8 3.5 11.4c0 3.7 2.4 6.9 5.9 8.1l-.9-2.7c-.4-1.3.4-2.8 1.8-3.1 1.7-.4 3.2.6 4.2 1.8.8 1 1.4 2.3 1.2 3.8 2.9-1.4 4.8-4.4 4.8-7.9C20.5 6.8 16.8 3 12 3z" fill="#E0234E" />
        </svg>
      );
    case "laravel":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M4 7.5l4-2.3 4 2.3v4.6l4-2.3 4 2.3v4.6l-8 4.6-8-4.6V7.5z" fill="none" stroke="#FF2D20" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );
    case "php":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
          <text x="12" y="14.7" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="monospace">
            PHP
          </text>
        </svg>
      );
    case "node":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#5FA04E" />
          <text x="12" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="monospace">
            JS
          </text>
        </svg>
      );
    case "odoo":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <circle cx="7" cy="12" r="3" fill="none" stroke="#714B67" strokeWidth="2" />
          <circle cx="14.5" cy="12" r="3" fill="none" stroke="#714B67" strokeWidth="2" />
          <circle cx="20.5" cy="12" r="1.8" fill="#8F8F8F" />
        </svg>
      );
    case "rest":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M5 8h11m-3-3l3 3-3 3M19 16H8m3 3l-3-3 3-3" fill="none" stroke="#0071E3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "jwt":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7]">
          <path d="M10.2 0v6.456L12 8.928l1.8-2.472V0zm3.6 6.456v3.072l2.904-.96L20.52 3.36l-2.928-2.136zm2.904 2.112l-1.8 2.496 2.928.936 6.144-1.992-1.128-3.432zM17.832 12l-2.928.936 1.8 2.496 6.144 1.992 1.128-3.432zm-1.128 3.432l-2.904-.96v3.072l3.792 5.232 2.928-2.136zM13.8 17.544L12 15.072l-1.8 2.472V24h3.6zm-3.6 0v-3.072l-2.904.96L3.48 20.64l2.928 2.136zm-2.904-2.112l1.8-2.496L6.168 12 .024 13.992l1.128 3.432zM6.168 12l2.928-.936-1.8-2.496-6.144-1.992-1.128 3.432zm1.128-3.432l2.904.96V6.456L6.408 1.224 3.48 3.36Z" />
        </svg>
      );
    case "tailwind":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M7.5 10.5C8.5 7.5 10.5 6 13 6c3.5 0 4 2.5 5.8 3 1.2.3 2.2-.1 3.2-1-.9 3-2.9 4.5-5.4 4.5-3.5 0-4-2.5-5.8-3-1.2-.3-2.2.1-3.3 1zM3 16c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 5.8 3 1.2.3 2.2-.1 3.2-1-.9 3-2.9 4.5-5.4 4.5-3.5 0-4-2.5-5.8-3-1.2-.3-2.2.1-3.3 1z" fill="#06B6D4" />
        </svg>
      );
    case "uikit":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="#2396F3" className="shrink-0">
          <path d="M17.697 3.292l-4.109 2.489 4.738 2.696v7.077l-6.365 3.538-6.258-3.538v-5.485L1.596 7.956V18l10.219 6 10.589-6V6.002l-4.707-2.71zm-1.904-.989L11.813 0 7.665 2.568l4.032 2.218 4.096-2.483z" />
        </svg>
      );
    case "antd":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="#0170FE" className="shrink-0">
          <path d="M17.451 6.68a1.3 1.3 0 000-1.838l-4.423-4.42a1.45 1.45 0 00-2.05.013L.426 10.98a1.44 1.44 0 000 2.047L10.975 23.567a1.45 1.45 0 002.05 0l4.423-4.421a1.3 1.3 0 00-1.84-1.838l-3.35 3.354a.35.35 0 01-.495 0l-8.427-8.419a.35.35 0 010-.495L11.76 3.33a.35.35 0 01.495 0l3.355 3.352c.509.509 1.334.509 1.84 0zm-8.245 5.376a2.848 2.845 0 105.697 0 2.848 2.845 0 10-5.697 0zm14.367-1.035l-3.293-3.277a1.3 1.3 0 00-1.84 1.841l2.223 2.221a.35.35 0 010 .496l-2.192 2.189a1.3 1.3 0 001.84 1.838l3.264-3.26a1.445 1.445 0 00-.002-2.048z" />
        </svg>
      );
    case "postgres":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M6.5 9.2C6.5 5.9 9 4 12 4s5.5 1.9 5.5 5.2c0 3.4-1.8 6-3.2 8.2-.7 1-.9 2.6-2.3 2.6s-1.6-1.6-2.3-2.6C8.3 15.2 6.5 12.6 6.5 9.2z" fill="#4169E1" />
          <circle cx="10" cy="9" r="1" fill="#FFFFFF" />
          <circle cx="14" cy="9" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "mysql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <ellipse cx="12" cy="7" rx="7.5" ry="3" fill="#4479A1" />
          <path d="M4.5 7v10c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V7" fill="none" stroke="#F29111" strokeWidth="1.7" />
        </svg>
      );
    case "flutter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M13.5 2L4 11.5l3 3L19.5 2h-6z" fill="#54C5F8" />
          <path d="M13.5 11.2L8.7 16l3.1 3.1 4.8-4.8-3.1-3.1z" fill="#01579B" />
          <path d="M13.5 11.2L19.5 11.2 14.5 16.2 11.8 19.1 14.8 22h4.7l-6-6 3-2.8z" fill="#29B6F6" />
        </svg>
      );
    case "electron":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="12" r="9.5" fill="#1F2937" stroke="#9FEAF9" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="7" ry="2.8" fill="none" stroke="#9FEAF9" strokeWidth="1.2" transform="rotate(-30 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#9FEAF9" />
        </svg>
      );
    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="#F03C2E" className="shrink-0">
          <path d="M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <rect x="5" y="9" width="3" height="3" rx="0.5" fill="#2496ED" />
          <rect x="9" y="9" width="3" height="3" rx="0.5" fill="#2496ED" />
          <rect x="13" y="9" width="3" height="3" rx="0.5" fill="#2496ED" />
          <rect x="9" y="5" width="3" height="3" rx="0.5" fill="#38BDF8" />
          <path d="M3 13.5h15.5c2 0 3.2-.8 3.5-2 .3 3.7-2.6 7-8.8 7C7.5 18.5 3.6 16.5 3 13.5z" fill="#2496ED" />
        </svg>
      );
    case "vite":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="#9135FF" className="shrink-0">
          <path d="M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746l5.008-14.32A.57.57 0 0 1 5.475.54h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745a.56.56 0 0 1 .45.925z" />
        </svg>
      );
    case "webpack":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="#8DD6F9" className="shrink-0">
          <path d="M22.2 18.5l-9.77 5.5v-4.29l6.09-3.33 3.68 2.12zm.67-.6V6.39l-3.58 2.05v7.4l3.58 2.06zm-21.07.6l9.77 5.5v-4.29l-6.09-3.33-3.68 2.12zm-.67-.6V6.39l3.58 2.05v7.4L1.13 17.9zm.42-12.26L11.57 0v4.14L5.15 7.66 1.55 5.64zm20.9 0L12.43 0v4.14l6.42 3.52 3.6-2.02zm-10.88 13.1l-6-3.29V8.94l6 3.45v6.35zm.86 0l6-3.29V8.94l-6 3.45v6.35zM5.97 8.18L12 4.88l6.03 3.3L12 11.65 5.97 8.18z" />
        </svg>
      );
    case "gemini":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z" fill="#0071E3" />
        </svg>
      );
    case "ffmpeg":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#10B981" />
          <polygon points="10,8.5 16.5,12 10,15.5" fill="#FFFFFF" />
        </svg>
      );
    case "mcp":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#1D1D1F" />
          <circle cx="8.5" cy="12" r="2" fill="#38BDF8" />
          <circle cx="15.5" cy="8.5" r="2" fill="#0071E3" />
          <circle cx="15.5" cy="15.5" r="2" fill="#38BDF8" />
          <path d="M10.3 11l3.4-1.8M10.3 13l3.4 1.8" stroke="#A1A1A6" strokeWidth="1.4" />
        </svg>
      );
    case "redis":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <ellipse cx="12" cy="16" rx="8" ry="3.2" fill="#B91C1C" />
          <ellipse cx="12" cy="12" rx="8" ry="3.2" fill="#DC2626" />
          <ellipse cx="12" cy="8" rx="8" ry="3.2" fill="#EF4444" />
        </svg>
      );
    default:
      return <Code size={size} weight="duotone" aria-hidden="true" className="shrink-0 text-[#0071E3] dark:text-[#2997FF]" />;
  }
}
