import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { resumeData } from "../../data/resume";
import { PROJECT_ACCENT_COLORS } from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";

/**
 * Slide-over project notes drawer presenting tech stack, measured benchmarks,
 * implementation highlights, and repository link.
 */
export function ProjectDetailDrawer() {
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);
  const setSelectedProjectId = usePortfolioStore((s) => s.setSelectedProjectId);
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const project = resumeData.projects.find((p) => p.id === selectedProjectId);

  useEffect(() => {
    if (!selectedProjectId) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKey);
      previousFocusRef.current?.focus?.();
    };
  }, [selectedProjectId, setSelectedProjectId]);

  const accent = project
    ? PROJECT_ACCENT_COLORS[project.id] ?? "#dca038"
    : "#dca038";

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-40 bg-[#050608]/60 backdrop-blur-[2px]"
          />

          <motion.aside
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%", opacity: 0.5 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%", opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.12 : 0.26,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="glass-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col overflow-y-auto border-l border-[#cfd4dc]/20 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: `${accent}1f`,
                    color: accent,
                    border: `1px solid ${accent}44`,
                  }}
                >
                  Project Notes
                </span>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#f3f4f6]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#adb4c0]">{project.subtitle}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProjectId(null)}
                className="cursor-pointer rounded-lg border border-[#cfd4dc]/20 bg-[#171a22] p-2 text-[#adb4c0] transition-colors duration-150 hover:border-[#dca038]/60 hover:text-[#f3f4f6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-[#7f8796]">
                  Overview
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#cfd4dc]">
                  {project.summary}
                </p>
              </div>

              {project.problemStatement && (
                <div>
                  <h4 className="text-xs font-semibold text-[#7f8796]">
                    Problem Statement
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#adb4c0]">
                    {project.problemStatement}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold text-[#7f8796]">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#cfd4dc]/15 bg-[#171a22] px-2.5 py-1 font-mono text-xs text-[#e5e7eb]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold text-[#7f8796]">
                Evaluation &amp; Results
              </h4>
              {project.evaluationSummary && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#adb4c0]">
                  {project.evaluationSummary}
                </p>
              )}
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-lg border border-[#cfd4dc]/12 bg-[#13161d] p-3"
                  >
                    <div
                      className="font-mono text-lg font-bold tabular-nums"
                      style={{ color: accent }}
                    >
                      {metric.value}
                    </div>
                    <div className="text-xs font-medium text-[#f3f4f6]">
                      {metric.label}
                    </div>
                    {metric.context && (
                      <div className="mt-0.5 text-[11px] text-[#7f8796]">
                        {metric.context}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold text-[#7f8796]">
                Key Features
              </h4>
              {project.keyFeatures && project.keyFeatures.length > 0 ? (
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#cfd4dc]">
                  {project.keyFeatures.map((feat) => (
                    <li key={feat.title} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      <span>
                        <strong className="font-semibold text-[#f3f4f6]">
                          {feat.title}:
                        </strong>{" "}
                        {feat.description}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#cfd4dc]">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {project.engineeringHighlights && (
              <div className="mt-6">
                <h4 className="text-xs font-semibold text-[#7f8796]">
                  Engineering Highlights
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#adb4c0]">
                  {project.engineeringHighlights}
                </p>
              </div>
            )}

            <div className="mt-8 border-t border-[#cfd4dc]/15 pt-5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#dca038] px-4 py-3 text-sm font-semibold text-[#101217] transition-colors duration-150 hover:bg-[#e8b04b]"
              >
                <Github className="h-4 w-4" />
                <span>View Repository on GitHub</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
