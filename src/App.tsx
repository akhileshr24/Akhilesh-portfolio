import { useState } from "react";
import { PortfolioCanvas } from "./components/canvas/PortfolioCanvas";
import { Portfolio2DFallback } from "./components/fallback/Portfolio2DFallback";
import { ContactFooter } from "./components/ui/ContactFooter";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import { HeroOverlay } from "./components/ui/HeroOverlay";
import { NavbarHUD } from "./components/ui/NavbarHUD";
import { Preloader } from "./components/ui/Preloader";
import { ProjectDetailDrawer } from "./components/ui/ProjectDetailDrawer";
import { ProjectsOverlay } from "./components/ui/ProjectsOverlay";
import { SkillsOverlay } from "./components/ui/SkillsOverlay";
import { TimelineOverlay } from "./components/ui/TimelineOverlay";
import { useDeviceCapability } from "./hooks/useDeviceCapability";
import { usePointerParallax } from "./hooks/usePointerParallax";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { usePortfolioStore } from "./store/usePortfolioStore";

export function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const force2DMode = usePortfolioStore((s) => s.force2DMode);
  const capability = useDeviceCapability(force2DMode);
  const is3DActive = !capability.shouldUseFallback2D;

  const scrollRef = useScrollProgress(true);
  const pointerRef = usePointerParallax(is3DActive);

  const canUse3D =
    capability.hasWebGL &&
    !capability.isMobileViewport &&
    !capability.prefersReducedMotion &&
    !capability.isLowPower;

  return (
    <div className="relative min-h-screen bg-[#090a0d] text-[#f3f4f6]">
      <NavbarHUD isFallback2D={!is3DActive} canUse3D={canUse3D} />

      {is3DActive ? (
        <ErrorBoundary fallback={<Portfolio2DFallback />}>
          <Preloader ready={sceneReady} />
          <PortfolioCanvas
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            onReady={() => setSceneReady(true)}
          />

          <main className="pointer-events-none relative z-10">
            <HeroOverlay />
            <TimelineOverlay />
            <ProjectsOverlay />
            <SkillsOverlay />
            <ContactFooter />
          </main>

          <ProjectDetailDrawer />
        </ErrorBoundary>
      ) : (
        <Portfolio2DFallback />
      )}
    </div>
  );
}

export default App;
