import { useEffect, useRef } from "react";
import { Layers, Monitor } from "lucide-react";
import { resumeData } from "../../data/resume";
import { SECTIONS } from "../../data/sceneConfig";
import { scrollToSection } from "../../hooks/useScrollProgress";
import { usePortfolioStore } from "../../store/usePortfolioStore";

interface NavbarHUDProps {
  isFallback2D: boolean;
  canUse3D: boolean;
}

/**
 * Floating navigation bar with hairline scroll indicator, section links,
 * and mobile quick-jump pill bar.
 */
export function NavbarHUD({ isFallback2D, canUse3D }: NavbarHUDProps) {
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const force2DMode = usePortfolioStore((s) => s.force2DMode);
  const setForce2DMode = usePortfolioStore((s) => s.setForce2DMode);
  const setSelectedProjectId = usePortfolioStore((s) => s.setSelectedProjectId);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const syncBar = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncBar);
    };

    syncBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#1c1f27]"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#dca038] transition-transform duration-75"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => {
            setSelectedProjectId(null);
            scrollToSection("hero");
          }}
          className="glass-pill pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-left transition-colors hover:border-[#dca038]/50"
        >
          <span className="h-2 w-2 rounded-full bg-[#dca038]" />
          <span className="text-sm font-semibold tracking-tight text-[#f3f4f6]">
            {resumeData.bio.name}
          </span>
        </button>

        <nav
          aria-label="Primary portfolio sections"
          className="glass-pill pointer-events-auto hidden items-center gap-1 rounded-full p-1 md:flex"
        >
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setSelectedProjectId(null);
                  scrollToSection(sec.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[#dca038]/20 text-[#f3f4f6] ring-1 ring-[#dca038]/45"
                    : "text-[#adb4c0] hover:bg-[#1e222b] hover:text-[#f3f4f6]"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2">
          {canUse3D && (
            <button
              type="button"
              onClick={() => setForce2DMode(!force2DMode)}
              title={
                isFallback2D
                  ? "Switch to interactive 3D view"
                  : "Switch to 2D reading view"
              }
              className="glass-pill flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[#e5e7eb] transition-colors duration-150 hover:border-[#dca038]/50"
            >
              {isFallback2D ? (
                <>
                  <Layers className="h-3.5 w-3.5 text-[#dca038]" />
                  <span>3D View</span>
                </>
              ) : (
                <>
                  <Monitor className="h-3.5 w-3.5 text-[#dca038]" />
                  <span>2D View</span>
                </>
              )}
            </button>
          )}
        </div>
      </header>

      <nav
        aria-label="Mobile section navigation"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:hidden"
      >
        <div className="glass-pill pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setSelectedProjectId(null);
                  scrollToSection(sec.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#dca038] text-[#101217]"
                    : "text-[#adb4c0] hover:text-[#f3f4f6]"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
