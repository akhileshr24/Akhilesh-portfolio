import { resumeData } from "../../data/resume";
import { PROJECT_ACCENT_COLORS } from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";

/**
 * Compact header for the 3D Projects Showcase section, keeping the center
 * open for the studio display tablets while providing keyboard triggers.
 */
export function ProjectsOverlay() {
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);
  const setSelectedProjectId = usePortfolioStore((s) => s.setSelectedProjectId);

  return (
    <section
      id="section-projects"
      className="pointer-events-none relative flex min-h-screen flex-col justify-between px-6 py-20 sm:px-12 lg:px-20"
    >
      <div className="glass-panel pointer-events-auto mx-auto flex w-full max-w-4xl flex-col items-start justify-between gap-4 rounded-2xl px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold tracking-[-0.015em] text-[#f3f4f6] sm:text-xl">
            Selected Work
          </h2>
          <p className="mt-0.5 text-xs text-[#adb4c0]">
            Two systems built and measured end to end. Click a monolith or pick
            one below.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {resumeData.projects.map((project) => {
            const isSelected = selectedProjectId === project.id;
            const accent = PROJECT_ACCENT_COLORS[project.id] ?? "#dca038";
            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedProjectId(isSelected ? null : project.id)
                }
                className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                  isSelected
                    ? "border-[#dca038] bg-[#dca038]/20 text-[#f3f4f6]"
                    : "border-[#cfd4dc]/20 bg-[#171a22] text-[#cfd4dc] hover:border-[#dca038]/55 hover:text-[#f3f4f6]"
                }`}
              >
                <span
                  className="mr-2 inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                {project.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none h-8" />
    </section>
  );
}
