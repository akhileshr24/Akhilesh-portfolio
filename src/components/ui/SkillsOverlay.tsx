import { useMemo } from "react";
import { resumeData } from "../../data/resume";
import { SKILL_CATEGORY_COLORS } from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { getSkillContextList } from "../../utils/resumeSelectors";

/**
 * Interactive hardware rack panel allowing domain filtering and inspecting
 * real project/experience cross-references.
 */
export function SkillsOverlay() {
  const skillsContext = useMemo(() => getSkillContextList(), []);
  const hoveredSkillId = usePortfolioStore((s) => s.hoveredSkillId);
  const selectedCategoryId = usePortfolioStore((s) => s.selectedCategoryId);
  const setHoveredSkillId = usePortfolioStore((s) => s.setHoveredSkillId);
  const setSelectedCategoryId = usePortfolioStore(
    (s) => s.setSelectedCategoryId
  );

  const hoveredSkill = skillsContext.find((s) => s.id === hoveredSkillId);
  const activeGroup = resumeData.skills.find(
    (g) => g.id === selectedCategoryId
  );

  return (
    <section
      id="section-skills"
      className="pointer-events-none relative flex min-h-screen items-center px-6 py-20 sm:px-12 lg:px-20"
    >
      <div className="glass-panel pointer-events-auto w-full max-w-md rounded-2xl p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold tracking-[-0.015em] text-[#f3f4f6]">
            Tools &amp; Stack
          </h2>
          <span className="font-mono text-xs text-[#7f8796] tabular-nums">
            {skillsContext.length} total
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#adb4c0]">
          Select a domain or hover any node in the 3D sphere to see where each
          tool was applied.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={selectedCategoryId === null}
            onClick={() => setSelectedCategoryId(null)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 ${
              selectedCategoryId === null
                ? "border-[#dca038]/65 bg-[#dca038]/15 text-[#f3f4f6]"
                : "border-[#cfd4dc]/15 bg-[#111319] text-[#7f8796] hover:text-[#f3f4f6]"
            }`}
          >
            All
          </button>

          {resumeData.skills.map((group) => {
            const isSelected = selectedCategoryId === group.id;
            const color = SKILL_CATEGORY_COLORS[group.id] ?? "#dca038";
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedCategoryId(isSelected ? null : group.id)
                }
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? "border-[#dca038]/65 bg-[#dca038]/15 text-[#f3f4f6]"
                    : "border-[#cfd4dc]/15 bg-[#111319] text-[#adb4c0] hover:border-[#cfd4dc]/30 hover:text-[#f3f4f6]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span>{group.category}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-[#cfd4dc]/15 bg-[#111319] p-4">
          {hoveredSkill ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-[#f3f4f6]">
                  {hoveredSkill.name}
                </span>
                <span
                  className="rounded px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: `${hoveredSkill.color}20`,
                    color: hoveredSkill.color,
                  }}
                >
                  {hoveredSkill.categoryName}
                </span>
              </div>
              <div className="mt-2.5 text-xs font-medium text-[#7f8796]">
                Used in
              </div>
              <ul className="mt-1 space-y-1 text-xs text-[#cfd4dc]">
                {hoveredSkill.appliedIn.map((ctx) => (
                  <li key={ctx} className="flex gap-2">
                    <span className="text-[#dca038]">-</span>
                    <span>{ctx}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : activeGroup ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#f3f4f6]">
                  {activeGroup.category}
                </span>
                <span className="font-mono text-[11px] text-[#7f8796] tabular-nums">
                  {activeGroup.skills.length} items
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeGroup.skills.map((skill) => {
                  const skillId = `${activeGroup.id}:${skill}`;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onMouseEnter={() => setHoveredSkillId(skillId)}
                      onFocus={() => setHoveredSkillId(skillId)}
                      onClick={() => setHoveredSkillId(skillId)}
                      className="cursor-pointer rounded-lg border border-[#cfd4dc]/15 bg-[#181b22] px-2.5 py-1 font-mono text-xs text-[#e5e7eb] transition-colors duration-150 hover:border-[#dca038]/60 hover:text-[#f3f4f6]"
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-xs leading-relaxed text-[#7f8796]">
              Hover any node in the 3D constellation or select a domain above to
              inspect its tools.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
