"use client";

import { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";

export function getNeuStyles(dark: boolean) {
  return {
    pageBg: dark ? "bg-[#1e2430] text-slate-200" : "bg-[#eef2f8] text-slate-700",
    extruded: dark
      ? "bg-[#1e2430] shadow-[10px_10px_22px_#141820,-10px_-10px_22px_#283040]"
      : "bg-[#eef2f8] shadow-[10px_10px_22px_#cfd8e6,-10px_-10px_22px_#ffffff]",
    extrudedSm: dark
      ? "bg-[#1e2430] shadow-[6px_6px_14px_#141820,-6px_-6px_14px_#283040]"
      : "bg-[#eef2f8] shadow-[6px_6px_14px_#cfd8e6,-6px_-6px_14px_#ffffff]",
    pressed: dark
      ? "bg-[#1e2430] shadow-[inset_6px_6px_12px_#141820,inset_-6px_-6px_12px_#283040]"
      : "bg-[#eef2f8] shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff]",
    activePress: dark
      ? "active:shadow-[inset_6px_6px_12px_#141820,inset_-6px_-6px_12px_#283040]"
      : "active:shadow-[inset_6px_6px_12px_#cfd8e6,inset_-6px_-6px_12px_#ffffff]",
    input: dark
      ? "text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-slate-600/60"
      : "text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-white/80",
  };
}

export function SoftTree({
  size = "md",
  dark,
  highlighted = false,
}: {
  size?: "sm" | "md" | "lg";
  dark: boolean;
  highlighted?: boolean;
}) {
  const scale =
    size === "lg" ? "scale-100" : size === "md" ? "scale-85" : "scale-65";
  const strokeColor = dark ? "#94a3b8" : "#334155";

  return (
    <div
      className={`relative flex flex-col items-center ${scale} origin-bottom transition-transform duration-500 ${
        highlighted ? "-translate-y-1.5" : ""
      }`}
    >
      <div
        className={`relative h-24 w-16 rounded-t-full rounded-b-[45%] transition-all duration-500 ${
          dark
            ? "bg-gradient-to-br from-[#2a3345] via-[#222938] to-[#171c26] shadow-[10px_14px_22px_rgba(10,12,18,0.7),-6px_-6px_14px_rgba(48,58,78,0.45)]"
            : "bg-gradient-to-br from-white via-[#f3f6fb] to-[#e2e8f2] shadow-[10px_14px_22px_rgba(163,177,198,0.45),-6px_-6px_14px_rgba(255,255,255,0.95)]"
        }`}
      >
        <svg
          viewBox="0 0 60 110"
          className="absolute left-1/2 top-5 h-24 w-14 -translate-x-1/2 overflow-visible"
        >
          <line x1="30" y1="10" x2="30" y2="104" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="30" y1="26" x2="18" y2="14" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="30" y1="38" x2="42" y2="25" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="30" y1="54" x2="17" y2="42" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <div
        className={`mt-4 h-2.5 w-12 rounded-full blur-[1px] transition-colors duration-500 ${
          dark ? "bg-black/50" : "bg-[#94a3b8]/45"
        }`}
      />
    </div>
  );
}

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.03 2a9.97 9.97 0 0 0-8.65 14.95L2 22l5.2-1.36A9.97 9.97 0 1 0 12.03 2zm5.82 14.12c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.45-.14-1.02-.34-1.76-.66-3.09-1.33-5.11-4.46-5.26-4.66-.15-.21-1.26-1.68-1.26-3.2s.8-2.27 1.08-2.58c.28-.31.62-.39.83-.39h.6c.19 0 .45-.07.7.53.26.62.88 2.15.96 2.3.08.15.13.34.03.54-.1.21-.15.34-.31.52-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.77-.9.98-1.21.21-.31.41-.26.7-.15.28.1 1.81.85 2.12 1.01.31.15.52.23.59.36.08.13.08.75-.17 1.45z" />
  </svg>
);

export function ShareMenu({
  dark,
  direction = "up",
  onNotify,
  onToggle,
}: {
  dark: boolean;
  direction?: "up" | "down";
  onNotify: (msg: string) => void;
  onToggle?: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const neu = getNeuStyles(dark);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    onToggle?.(next);
  };

  const handleShare = async (platform: "copy" | "x" | "wa" | "li") => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = "Check out Oxian — a Soft 3D Mindful Workspace!";

    if (platform === "copy") {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        onNotify("Link copied to clipboard");
        setTimeout(() => setCopied(false), 1800);
      } catch {
        onNotify("Could not copy link");
      }
    } else if (platform === "x") {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        "_blank"
      );
    } else if (platform === "wa") {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
        "_blank"
      );
    } else if (platform === "li") {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        "_blank"
      );
    }

    setOpen(false);
    onToggle?.(false);
  };

  const offsets =
    direction === "up"
      ? [
          { id: "wa" as const, icon: WhatsAppIcon, pos: "-translate-x-24 -translate-y-14" },
          { id: "x" as const, icon: TwitterIcon, pos: "-translate-x-8 -translate-y-24" },
          { id: "li" as const, icon: LinkedInIcon, pos: "translate-x-10 -translate-y-24" },
          { id: "copy" as const, icon: copied ? Check : Copy, pos: "translate-x-24 -translate-y-14" },
        ]
      : [
          { id: "wa" as const, icon: WhatsAppIcon, pos: "-translate-x-36 translate-y-14" },
          { id: "x" as const, icon: TwitterIcon, pos: "-translate-x-24 translate-y-14" },
          { id: "li" as const, icon: LinkedInIcon, pos: "-translate-x-12 translate-y-14" },
          { id: "copy" as const, icon: copied ? Check : Copy, pos: "translate-x-0 translate-y-14" },
        ];

  return (
    <div className="relative flex items-center justify-center">
      {offsets.map(({ id, icon: Icon, pos }) => (
        <button
          key={id}
          type="button"
          onClick={() => handleShare(id)}
          aria-label={`Share via ${id}`}
          className={`absolute z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ease-out hover:scale-110 ${neu.extrudedSm} ${
            dark ? "text-slate-200" : "text-slate-700"
          } ${
            open
              ? `${pos} pointer-events-auto scale-100 opacity-100`
              : "pointer-events-none translate-x-0 translate-y-0 scale-0 opacity-0"
          }`}
        >
          <Icon className="h-4 w-4" />
        </button>
      ))}

      <button
        type="button"
        onClick={toggle}
        aria-label="Toggle share menu"
        className={`relative z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ${
          open ? neu.pressed : neu.extrudedSm
        } ${dark ? "text-slate-200" : "text-slate-700"}`}
      >
        <Share2 className="h-4 w-4" />
      </button>
    </div>
  );
}