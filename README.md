# Akhilesh R — Interactive 3D Portfolio

An interactive 3D developer portfolio built with **React**, **TypeScript**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, **Tailwind CSS**, and **Framer Motion**, driven by strongly typed portfolio data in [`src/data/resume.ts`](src/data/resume.ts).

## Features

- **Scroll-Driven 3D Camera Rig**: Smooth `CatmullRomCurve3` camera and look-at interpolation synchronized with native scroll progress and pointer parallax without per-frame React re-renders.
- **Refractive Glass & Metal 3D Sections**:
  - **Overview (`HeroCore`)**: Refractive crystal lens over a custom GLSL molten-amber shader core, encircled by brushed brass and titanium gimbal rings with instanced degree ticks.
  - **Background (`ExperienceTimeline3D`)**: Five orbital glass-and-metal milestone stations (Education, Certifications, IEEE Publication, and HPCL IT Intern) along an animated GLSL trajectory spline.
  - **Selected Work (`ProjectsShowcase3D` & `ProjectDetailDrawer`)**: Interactive floating monoliths with high-DPI `CanvasTexture` summaries and metrics. Selecting a monolith focuses the camera and opens a slide-over drawer with Overview, Problem Statement, Technology Stack, Evaluation & Results, Key Features, and Engineering Highlights.
  - **Tools & Stack (`SkillsConstellation3D`)**: 3D Fibonacci sphere clustering 33 tools across 8 domains with interactive domain filtering and real project cross-references.
  - **Contact (`ContactBeacon3D` & `ContactFooter`)**: Closing orbital beacon paired with one-click copy-to-clipboard email and direct links.
- **Adaptive Performance & 2D Fallback**:
  - `PerformanceMonitor` dynamically scales DPR (`[1, 2]`) and post-processing (`Bloom`, `Noise`, `Vignette`).
  - Automatically switches to a touch-friendly 2D layout (`Portfolio2DFallback`) on mobile viewports (`< 768px`), `prefers-reduced-motion`, low-power devices, or WebGL fallback, with a manual `2D View` / `3D View` toggle on desktop.

## Tech Stack

- **Core**: React 19, TypeScript, Vite 6
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `postprocessing`, custom GLSL
- **UI & State**: Tailwind CSS v4, Framer Motion, Zustand, Lucide React

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── Akhilesh_R_Resume.pdf
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── data/
    │   ├── resume.ts              # Structured bio, skills, experience, projects, education, publication
    │   └── sceneConfig.ts         # Palette tokens, camera spline curves, section anchors
    ├── hooks/
    │   ├── useDeviceCapability.ts # Mobile, reduced-motion, low-power & WebGL detection
    │   ├── usePointerParallax.ts  # Normalized pointer tracking
    │   └── useScrollProgress.ts   # Scroll progress ref & section detection
    ├── store/
    │   └── usePortfolioStore.ts   # Zustand UI & scene interaction state
    ├── utils/
    │   ├── fibonacciSphere.ts     # 3D skill cluster layout math
    │   ├── math.ts                # Frame-rate independent damping helpers
    │   └── resumeSelectors.ts     # Timeline & skill-to-project selectors
    └── components/
        ├── canvas/                # R3F Canvas, CameraRig, 3D section scenes & shaders
        ├── ui/                    # Glassmorphic overlays, Preloader, TechLogo & DetailDrawer
        └── fallback/              # Responsive 2D portfolio layout
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Links

- **GitHub**: [github.com/akhileshr24](https://github.com/akhileshr24)
- **LinkedIn**: [linkedin.com/in/akhilesh-r-a4aa86294](https://www.linkedin.com/in/akhilesh-r-a4aa86294)
- **IEEE Publication (CI2A 2026)**: [IEEE Xplore Document 11577061](https://ieeexplore.ieee.org/document/11577061)
- **Email**: `akhileshr1004@gmail.com`
