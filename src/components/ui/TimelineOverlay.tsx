import { useMemo } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, MapPin } from "lucide-react";
import { TIMELINE_TYPE_COLORS } from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { getTimelineMilestones } from "../../utils/resumeSelectors";

/**
 * Synchronized timeline panel displaying education, certifications,
 * IEEE publication, and HPCL internship milestones.
 */
export function TimelineOverlay() {
  const milestones = useMemo(() => getTimelineMilestones(), []);
  const activeMilestoneIndex = usePortfolioStore((s) => s.activeMilestoneIndex);
  const setActiveMilestoneIndex = usePortfolioStore(
    (s) => s.setActiveMilestoneIndex
  );

  const active = milestones[activeMilestoneIndex] ?? milestones[0];
  const accent = TIMELINE_TYPE_COLORS[active.type];

  const handleStep = (delta: number) => {
    const next =
      (activeMilestoneIndex + delta + milestones.length) % milestones.length;
    setActiveMilestoneIndex(next);
  };

  return (
    <section
      id="section-timeline"
      className="pointer-events-none relative flex min-h-screen items-center px-6 py-20 sm:px-12 lg:px-20"
    >
      <div className="glass-panel pointer-events-auto w-full max-w-lg rounded-2xl p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#f3f4f6]">Background</h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous milestone"
              onClick={() => handleStep(-1)}
              className="cursor-pointer rounded-lg border border-[#cfd4dc]/15 bg-[#171a22] p-1 text-[#adb4c0] transition-colors duration-150 hover:border-[#dca038]/55 hover:text-[#f3f4f6]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[4ch] text-center font-mono text-xs text-[#adb4c0] tabular-nums">
              {activeMilestoneIndex + 1} / {milestones.length}
            </span>
            <button
              type="button"
              aria-label="Next milestone"
              onClick={() => handleStep(1)}
              className="cursor-pointer rounded-lg border border-[#cfd4dc]/15 bg-[#171a22] p-1 text-[#adb4c0] transition-colors duration-150 hover:border-[#dca038]/55 hover:text-[#f3f4f6]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {milestones.map((item, idx) => {
            const isSelected = idx === activeMilestoneIndex;
            const dotColor = TIMELINE_TYPE_COLORS[item.type];
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveMilestoneIndex(idx)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? "border-[#dca038]/65 bg-[#dca038]/15 text-[#f3f4f6]"
                    : "border-[#cfd4dc]/15 bg-[#111319] text-[#7f8796] hover:border-[#cfd4dc]/30 hover:text-[#f3f4f6]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: dotColor }}
                />
                <span>{item.badgeLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 border-t border-[#cfd4dc]/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="rounded-md px-2 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: `${accent}1f`,
                color: accent,
                border: `1px solid ${accent}44`,
              }}
            >
              {active.badgeLabel}
            </span>
            <span className="font-mono text-xs text-[#adb4c0] tabular-nums">
              {active.period}
            </span>
          </div>

          <h3 className="mt-3 text-xl font-bold leading-snug text-[#f3f4f6]">
            {active.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#dca038]">
            {active.organization}
          </p>

          {active.location && (
            <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#7f8796]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{active.location}</span>
            </div>
          )}

          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#cfd4dc]">
            {active.highlights.map((bullet, i) => (
              <li key={i} className="flex gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {active.url && (
            <a
              href={active.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#dca038] underline-offset-4 hover:underline"
            >
              <span>{active.urlLabel ?? "Read paper"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
