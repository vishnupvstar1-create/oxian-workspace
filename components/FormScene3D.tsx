"use client";

import { useState } from "react";
import { Share2, Globe, Check, Sun, Moon } from "lucide-react";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

function SoftTree({
  size = "md",
  dark,
}: {
  size?: "sm" | "md" | "lg";
  dark: boolean;
}) {
  const scale =
    size === "lg" ? "scale-100" : size === "md" ? "scale-85" : "scale-65";
  const strokeColor = dark ? "#94a3b8" : "#334155";

  return (
    <div className={`relative flex flex-col items-center ${scale} origin-bottom`}>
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
          <line
            x1="30"
            y1="10"
            x2="30"
            y2="104"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="30"
            y1="26"
            x2="18"
            y2="14"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="30"
            y1="38"
            x2="42"
            y2="25"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="30"
            y1="54"
            x2="17"
            y2="42"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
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

const SOCIALS = [
  { id: "fb", icon: FacebookIcon, offset: "-translate-x-24 -translate-y-16" },
  { id: "tw", icon: TwitterIcon, offset: "-translate-x-8 -translate-y-24" },
  { id: "ig", icon: InstagramIcon, offset: "translate-x-10 -translate-y-24" },
  { id: "web", icon: Globe, offset: "translate-x-24 -translate-y-16" },
];

export default function FormScene3D() {
  const [dark, setDark] = useState(false);
  const [screen, setScreen] = useState<"welcome" | "signin" | "signup">("welcome");
  const [remember, setRemember] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const isWelcome = screen === "welcome";

  // Theme-aware Soft 3D Neumorphic classes
  const neuExtruded = dark
    ? "bg-[#1e2430] shadow-[10px_10px_22px_#141820,-10px_-10px_22px_#283040]"
    : "bg-[#eef2f8] shadow-[10px_10px_22px_#cfd8e6,-10px_-10px_22px_#ffffff]";

  const neuExtrudedSm = dark
    ? "bg-[#1e2430] shadow-[6px_6px_14px_#141820,-6px_-6px_14px_#283040]"
    : "bg-[#eef2f8] shadow-[6px_6px_14px_#cfd8e6,-6px_-6px_14px_#ffffff]";

  const neuPressed = dark
    ? "bg-[#1e2430] shadow-[inset_6px_6px_12px_#141820,inset_-6px_-6px_12px_#283040]"
    : "bg-[#eef2f8] shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff]";

  const activePress = dark
    ? "active:shadow-[inset_6px_6px_12px_#141820,inset_-6px_-6px_12px_#283040]"
    : "active:shadow-[inset_6px_6px_12px_#cfd8e6,inset_-6px_-6px_12px_#ffffff]";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 8, y: x * 8 });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className={`relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10 transition-colors duration-500 ${
        dark ? "bg-[#1e2430] text-slate-200" : "bg-[#eef2f8] text-slate-700"
      }`}
      style={{ perspective: "1200px" }}
    >
      {/* 3D Interactive Card Wrapper */}
      <div
        className="relative z-10 transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        //   transformStyle: "preserve-3d",
        }}
      >
        {/* Tilted 3D Back Plate when Share is open */}
        <div
          className={`pointer-events-none absolute inset-0 rounded-[40px] ${neuExtruded} transition-all duration-500 ${
            shareOpen ? "rotate-12 scale-105 opacity-100" : "rotate-0 scale-95 opacity-0"
          }`}
        />

        {/* Main Soft-3D Frame */}
        <div
          className={`relative h-[620px] w-[340px] rounded-[40px] transition-all duration-500 sm:w-[370px] ${neuExtruded}`}
        >
          {/* Dark / Light Mode Toggle Button */}
          {/* <button
            type="button"
            onClick={() => setDark((prev) => !prev)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className={`absolute right-6 top-6 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${neuExtrudedSm} ${
              dark ? "text-amber-300" : "text-slate-600"
            }`}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button> */}

          {/* Clipped inner layer for the sliding trees */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[40px]">
            <div
              className={`absolute bottom-0 left-1/2 flex -translate-x-1/2 items-end gap-4 transition-all duration-700 ease-in-out ${
                isWelcome
                  ? "translate-y-[-28px] opacity-100"
                  : "translate-y-[58px] opacity-85"
              }`}
            >
              <SoftTree size="lg" dark={dark} />
              <SoftTree size="sm" dark={dark} />
              <SoftTree size="lg" dark={dark} />
              <SoftTree size="sm" dark={dark} />
            </div>
          </div>

          {/* 1. WELCOME SCREEN */}
          <div
            className={`absolute inset-0 z-10 flex flex-col items-center pt-24 transition-all duration-500 ease-out ${
              isWelcome
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-10 opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={() => setScreen("signin")}
              aria-label="Open Sign In"
              className={`group flex h-20 w-20 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${neuExtruded}`}
            >
              <div
                className={`h-6 w-6 rounded-full border-[3.5px] transition-transform duration-300 group-hover:scale-110 ${
                  dark
                    ? "border-slate-300/80 shadow-[inset_2px_2px_4px_#0f131a]"
                    : "border-white shadow-[inset_2px_2px_4px_#cbd5e1]"
                }`}
              />
            </button>

            <div className="mt-14 flex flex-col items-center gap-3 text-center">
              <span
                className={`text-lg font-semibold tracking-wide ${
                  dark ? "text-slate-200" : "text-slate-600"
                }`}
              >
                Welcome
              </span>
              <span
                className={`text-sm font-medium ${
                  dark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                To
              </span>
              <span
                className={`text-xl font-bold tracking-wider ${
                  dark ? "text-white" : "text-slate-700"
                }`}
              >
                Oxian
              </span>
            </div>

            <p className="mt-6 text-[11px] tracking-wide text-slate-400">
              Tap the circle to continue
            </p>
          </div>

          {/* 2. SIGN IN / SIGN UP FORM SCREEN */}
          <div
            className={`relative z-20 flex h-full flex-col justify-between px-7 pb-7 pt-7 transition-all duration-500 ease-out ${
              isWelcome
                ? "pointer-events-none translate-y-10 opacity-0"
                : "pointer-events-auto translate-y-0 opacity-100"
            }`}
          >
            <div>
              {/* Top Recessed Square + Floating 3D Emblem */}
              <div className="mb-7 flex justify-center">
                <div
                  className={`relative flex h-28 w-28 items-center justify-center rounded-[28px] transition-all duration-500 ${neuPressed}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setShareOpen(false);
                      setScreen("welcome");
                    }}
                    title="Back to Welcome"
                    className={`flex h-14 w-14 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 ${neuExtrudedSm}`}
                  >
                    <div
                      className={`h-5 w-5 rounded-full border-[3px] ${
                        dark
                          ? "border-slate-300/80 shadow-[inset_2px_2px_4px_#0f131a]"
                          : "border-white shadow-[inset_2px_2px_4px_#cbd5e1]"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {screen === "signup" && (
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className={`w-full rounded-full px-6 py-3.5 text-sm outline-none transition ${neuPressed} ${
                      dark
                        ? "text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-slate-600/60"
                        : "text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-white/80"
                    }`}
                  />
                )}

                <input
                  type="text"
                  required
                  placeholder="User Name"
                  className={`w-full rounded-full px-6 py-3.5 text-sm outline-none transition ${neuPressed} ${
                    dark
                      ? "text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-slate-600/60"
                      : "text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-white/80"
                  }`}
                />

                <input
                  type="password"
                  required
                  placeholder="Password"
                  className={`w-full rounded-full px-6 py-3.5 text-sm outline-none transition ${neuPressed} ${
                    dark
                      ? "text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-slate-600/60"
                      : "text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-white/80"
                  }`}
                />

                {/* Forget Password + 3D Checkmark */}
                <div className="flex items-center justify-between px-2 pt-1 text-xs text-slate-400">
                  <button
                    type="button"
                    className={`cursor-pointer transition ${
                      dark ? "hover:text-slate-200" : "hover:text-slate-600"
                    }`}
                  >
                    Forget Password?
                  </button>

                  <button
                    type="button"
                    onClick={() => setRemember((prev) => !prev)}
                    aria-label="Remember me"
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-all ${
                      remember ? neuPressed : neuExtrudedSm
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 transition ${
                        remember
                          ? dark
                            ? "text-slate-100 opacity-100"
                            : "text-slate-700 opacity-100"
                          : "opacity-25"
                      }`}
                    />
                  </button>
                </div>

                {/* Extruded 3D Submit Pill */}
                <div className="mt-3 flex justify-center">
                  <button
                    type="submit"
                    className={`w-44 cursor-pointer rounded-full py-3.5 text-sm font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-[0.97] ${neuExtrudedSm} ${activePress} ${
                      dark ? "text-slate-100" : "text-slate-700"
                    }`}
                  >
                    {submitted
                      ? "Done!"
                      : screen === "signin"
                      ? "Sign In"
                      : "Sign Up"}
                  </button>
                </div>
              </form>
            </div>

            {/* Bottom Row: Mode Switcher + 3D Share Button */}
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={() =>
                  setScreen((prev) => (prev === "signin" ? "signup" : "signin"))
                }
                className={`cursor-pointer text-xs transition ${
                  dark
                    ? "text-slate-400 hover:text-slate-200"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {screen === "signin" ? (
                  <span>
                    New here?{" "}
                    <strong className={dark ? "text-slate-100" : "text-slate-700"}>
                      Sign Up
                    </strong>
                  </span>
                ) : (
                  <span>
                    Already Registered?{" "}
                    <strong className={dark ? "text-slate-100" : "text-slate-700"}>
                      Sign In
                    </strong>
                  </span>
                )}
              </button>

              {/* 3D Share Button + Pop-out Discs */}
              <div className="relative flex items-center justify-center">
                {SOCIALS.map(({ id, icon: Icon, offset }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setShareOpen(false)}
                    aria-label={`Share on ${id}`}
                    className={`absolute flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ease-out hover:scale-110 ${neuExtrudedSm} ${
                      dark ? "text-slate-200" : "text-slate-700"
                    } ${
                      shareOpen
                        ? `${offset} pointer-events-auto scale-100 opacity-100`
                        : "pointer-events-none translate-x-0 translate-y-0 scale-0 opacity-0"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setShareOpen((prev) => !prev)}
                  aria-label="Toggle share menu"
                  className={`relative z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ${
                    shareOpen ? neuPressed : neuExtrudedSm
                  } ${dark ? "text-slate-200" : "text-slate-700"}`}
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
              {/* Dark / Light Mode Toggle Button */}
<button
  type="button"
  onClick={() => setDark((prev) => !prev)}
  aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
  className={`absolute right-6 top-6 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${neuExtrudedSm} ${
    dark ? "text-amber-300" : "text-slate-600"
  }`}
>
  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}