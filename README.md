# WASIM.SYS — Developer Portfolio (2027)

Futuristic, responsive personal portfolio for **Wasim Shah (`cod3-assassin`)**, built with **React 18**, **TypeScript**, **Vite**, and **Three.js**. Styled with a **robotics & shell HUD aesthetic** while showcasing real **React Native & Full-Stack Web** work.

## Key Features

- **Interactive 3D Robotics Avatar (`UNIT W-27`)**
  - Pure Three.js articulated mech bust with cursor-tracking visor eyes, sweeping LiDAR scanner bar, pulsing hex core reactor, counter-rotating gyroscopic rings, and orbiting telemetry nodes.
  - Drag-to-orbit support, **mode switcher** (`OPTIC` / `SHELL` / `MOBILE`), WCAG `Pause` / `Play` control, `prefers-reduced-motion` awareness, and an SVG fallback if WebGL is unavailable.
- **Interactive Shell Terminal (`wasim@lab:~`)**
  - Embedded command deck plus a global modal (`Ctrl/Cmd + K`) with command history (`↑`/`↓`) and clickable quick-command chips.
  - Supports: `help`, `whoami`, `neofetch`, `creamstock`, `orbit`, `gym`, `ls`, `ls projects/`, `skills`, `cat about.txt`, `cat education.log`, `mode optic|shell|mobile`, `theme dark|light`, `open <section>`, `contact`, `resume`, `clear`.
- **Featured Deployments**
  - **CreamStock** ([Live](https://creamstock.vercel.app/) · [GitHub](https://github.com/cod3-assassin/creamstock)) — Browser-HUD showcase highlighting the cold-chain ice cream factory ERP flow (`Suppliers → Raw Stock → Cold Room → Billing`), 11 modules, and Recharts analytics.
  - **Orbit** ([GitHub](https://github.com/cod3-assassin/Orbit)) — Interactive mobile phone hardware frame mirroring Orbit's 5 tabs (`Today`, `Routines`, `Goals`, `Wellness`, `Config`), working task/water/goal controls, and live 6-color accent switcher synced with Orbit's `src/design/colors.js`.
- **Project Archive (`ALL (08)`)**
  - Category-filterable grid covering **CreamStock**, **Orbit**, **AS GYM Manager** ([GitHub](https://github.com/cod3-assassin/GymManagerApp)), **Algorithm Visualizer**, **React 50 Projects**, **Recipe Hub**, **Skillsynergy**, and **Stylish Web Layout**.
  - Clicking any card opens a native `<dialog>` case-study modal with architecture/usage details, highlights, constraints, metrics, and links.
- **Skills Matrix**
  - 12 core skill modules (`HTML`, `CSS`, `JavaScript`, `React`, `Nodejs`, `MongoDB`, `Bootstrap`, `Tailwind CSS`, `Express.js`, `Git`, `Redux`, `DSA`) plus an ecosystem strip (`React Native`, `SQLite`, `Zustand`, `Reanimated`, `Notifee`, `GitHub`, `JWT / OAuth`, `Framer Motion`, `Recharts`, `GSAP`, `Vite`, `Vercel`), each linked to official documentation.
- **Dual Spatial Themes & Responsive Design**
  - **Dark Obsidian** (`#05070B`) and **Light Blueprint** (`#F1F5F9`) themes persisted in `localStorage`.
  - Built with modern CSS (`dvh`, `clamp()`, `@container` queries, scroll-driven progress indicator with JS fallback, native `<dialog>` light-dismiss fallback), subtle scanlines, live IST telemetry rail, and a mobile bottom quick-dock.
- **Privacy & Real Resume**
  - Zero silent visitor tracking or clipboard listeners.
  - Working resume download backed by `public/Wasim_Shah_Resume.pdf`.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI & Language | React 18, TypeScript 5 |
| Build Tool | Vite 6 |
| 3D Graphics | Three.js (code-split chunk) |
| Icons | Lucide React |
| Styling | Modern CSS custom properties, `@container` queries, scroll-driven animations |

## Project Structure

```text
portfolio-02/
├── public/
│   ├── favicon.svg                 # Custom WASIM.SYS monogram emblem
│   └── Wasim_Shah_Resume.pdf       # Downloadable resume
└── src/
    ├── assets/projects/            # Real project screenshots & app icons
    ├── components/
    │   ├── RobotAvatar3D.tsx       # Three.js interactive UNIT W-27 avatar
    │   ├── ShellTerminal.tsx       # Interactive CLI terminal deck
    │   ├── CreamStockPreview.tsx   # CreamStock browser-HUD showcase
    │   ├── OrbitPhoneShowcase.tsx  # Interactive Orbit mobile phone preview
    │   └── ProjectModal.tsx        # Native <dialog> case-study modal
    ├── data/
    │   └── portfolioData.ts        # Profile, 8 projects, skills & education
    ├── styles/
    │   └── theme.css               # Dual-theme HUD design system
    ├── App.tsx                     # Main layout, nav, shell & dialogs
    └── main.tsx
```

## Getting Started

```bash
cd portfolio-02
npm install
npm run dev
```

### Production Build

```bash
npm run build      # Runs tsc --noEmit && vite build
npm run preview    # Previews dist/ locally
```

## Replacing Orbit Mockups With Real Screenshots

Capture screens from your Android device or emulator:

```bash
adb exec-out screencap -p > orbit-today.png
```

Drop PNGs into `src/assets/projects/orbit/` and swap them inside `src/components/OrbitPhoneShowcase.tsx`.
