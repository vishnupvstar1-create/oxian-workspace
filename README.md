# Oxian — Soft 3D Mindful Focus Workspace

A tactile, Neumorphic (Soft 3D) focus workspace built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed around dual-tone layered shadows, 3D cursor perspective, and calm interactive transitions, Oxian combines an animated onboarding flow with a working productivity dashboard.

**Live Demo:** `https://oxian-workspace.vercel.app/`

---

## Features

- **Animated Welcome-to-Auth Flow:** Interactive "Welcome To Oxian" landing screen with sculpted 3D trees that smoothly slide down as the Sign In / Sign Up card enters.
- **Tactile Soft-3D UI & Mouse Tilt:** Pure CSS 3D perspective (`rotateX` / `rotateY`) and dual-tone extruded/inset shadows without heavy WebGL overhead.
- **Dark & Light Mode Parity:** Instant theme switching across cards, recessed inputs, sculpted trees, and ambient shadow tones, persisted in `localStorage`.
- **Pomodoro Focus Timer:** 25-minute Focus and 5-minute Break modes with an animated SVG progress ring, pause/reset controls, and session notifications.
- **Daily Intentions (Task Tracker):** Add, complete, filter (`All`, `Active`, `Done`), and delete tasks with `localStorage` persistence. Completing tasks subtly animates the workspace trees.
- **Synthesised Ambient Rain (Web Audio API):** Generates soft brown-noise rain ambience directly in the browser using `AudioContext` and a low-pass `BiquadFilter`—zero external audio files required.
- **Interactive 3D Share Menu:** Pop-out social discs supporting one-click Copy Link (with toast feedback), WhatsApp, X, and LinkedIn sharing.
- **One-Click Demo Access:** Allows visitors and recruiters to enter the workspace immediately without registering.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Custom Neumorphic shadow tokens & CSS 3D transforms)
- **Icons:** Lucide React & custom inline SVGs
- **Audio:** Native Web Audio API
- **Persistence:** Browser `localStorage`

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vishnupvstar1-create/oxian-workspace.git
   cd oxian-workspace
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## Project Structure

```text
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── NeumorphicUI.tsx   # Theme shadow tokens, sculpted 3D trees & Share menu
│   └── OxianApp.tsx       # Welcome/Auth flow, Focus Timer, Tasks & Web Audio engine
├── next.config.ts
└── README.md
```

---

## Deployment

Deployed on **Vercel**. Push the repository to GitHub, import it in Vercel, and deploy with the default Next.js build settings (`npm run build`).