import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { resumeData } from "../../data/resume";
import {
  PROJECT_ACCENT_COLORS,
  SKILL_CATEGORY_COLORS,
  TIMELINE_TYPE_COLORS,
} from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import {
  getSkillContextList,
  getTimelineMilestones,
} from "../../utils/resumeSelectors";
import { ProjectDetailDrawer } from "../ui/ProjectDetailDrawer";
import { TechLogo } from "../ui/TechLogo";

/**
 * Mobile-ready and reduced-motion 2D layout aligned to the studio titanium
 * and brass palette.
 */
export function Portfolio2DFallback() {
  const milestones = useMemo(() => getTimelineMilestones(), []);
  const skillContexts = useMemo(() => getSkillContextList(), []);
  const setSelectedProjectId = usePortfolioStore((s) => s.setSelectedProjectId);

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleGroups = selectedCategoryId
    ? resumeData.skills.filter((g) => g.id === selectedCategoryId)
    : resumeData.skills;

  const activeSkillInfo = skillContexts.find((s) => s.id === selectedSkillId);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.bio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090a0d] text-[#f3f4f6]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(220,160,56,0.1),transparent_48%),radial-gradient(circle_at_12%_78%,rgba(154,163,178,0.08),transparent_45%)]"
      />

      <main className="relative z-10 mx-auto max-w-5xl space-y-16 px-4 pb-28 pt-20 sm:space-y-20 sm:px-8 sm:pt-24">
        <section id="section-hero" className="scroll-mt-20">
          <div className="glass-panel rounded-2xl p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cfd4dc]/15 pb-4">
              <span className="text-xs font-medium text-[#adb4c0]">
                AI Engineer &amp; Python Backend Developer
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#7f8796]">
                <MapPin className="h-3.5 w-3.5 text-[#dca038]" />
                <span>{resumeData.bio.location}</span>
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-[-0.02em] text-[#f3f4f6] sm:text-5xl">
              {resumeData.bio.name}
            </h1>
            <p className="mt-2 text-base font-semibold text-[#dca038] sm:text-lg">
              {resumeData.bio.title}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#cfd4dc] sm:text-base">
              {resumeData.bio.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {resumeData.bio.featuredStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfd4dc]/15 bg-[#171a22] px-2.5 py-1 text-xs font-medium text-[#e5e7eb]"
                >
                  <TechLogo name={tech} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#section-projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#dca038] px-4 py-2.5 text-sm font-semibold text-[#101217] transition-colors hover:bg-[#e8b04b]"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#section-contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#cfd4dc]/20 bg-[#171a22] px-4 py-2.5 text-sm font-medium text-[#f3f4f6]"
              >
                <Mail className="h-4 w-4 text-[#dca038]" />
                <span>Get in Touch</span>
              </a>
              <a
                href="/Akhilesh_R_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#cfd4dc]/15 bg-[#111319] px-4 py-2.5 text-sm font-medium text-[#adb4c0] hover:text-[#f3f4f6]"
              >
                <FileDown className="h-4 w-4 text-[#dca038]" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </section>

        <section id="section-timeline" className="scroll-mt-20 space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#cfd4dc]/15 pb-3">
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#f3f4f6]">
              Background
            </h2>
            <span className="font-mono text-xs text-[#7f8796] tabular-nums">
              {milestones.length} entries
            </span>
          </div>
          <div className="space-y-4 border-l border-[#cfd4dc]/20 pl-5">
            {milestones.map((item) => {
              const color = TIMELINE_TYPE_COLORS[item.type];
              return (
                <div
                  key={item.id}
                  className="glass-panel relative rounded-2xl p-5"
                >
                  <span
                    className="absolute -left-[26px] top-6 h-3 w-3 rounded-full ring-4 ring-[#090a0d]"
                    style={{ backgroundColor: color }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-md px-2 py-0.5 text-xs font-medium"
                      style={{
                        backgroundColor: `${color}20`,
                        color,
                      }}
                    >
                      {item.badgeLabel}
                    </span>
                    <span className="font-mono text-xs text-[#adb4c0] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#f3f4f6]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#dca038]">
                    {item.organization}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#cfd4dc]">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#dca038] underline-offset-4 hover:underline"
                    >
                      <span>{item.urlLabel ?? "Read paper"}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section id="section-projects" className="scroll-mt-20 space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#cfd4dc]/15 pb-3">
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#f3f4f6]">
              Selected Work
            </h2>
            <span className="font-mono text-xs text-[#7f8796] tabular-nums">
              {resumeData.projects.length} projects
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {resumeData.projects.map((project, idx) => {
              const accent = PROJECT_ACCENT_COLORS[project.id] ?? "#dca038";
              const headlineMetric =
                project.metrics.find((m) => m.id === "hit-rate-at-4") ??
                project.metrics[0];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="glass-panel cursor-pointer rounded-2xl p-6 text-left transition-colors duration-150 hover:border-[#dca038]/55 active:scale-[0.99]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#7f8796] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[#dca038]">
                      Read notes
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#f3f4f6]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#dca038]">
                    {project.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#cfd4dc]">
                    {project.summary}
                  </p>
                  {headlineMetric && (
                    <div className="mt-4 rounded-xl border border-[#cfd4dc]/15 bg-[#111319] p-3">
                      <div
                        className="font-mono text-base font-bold tabular-nums"
                        style={{ color: accent }}
                      >
                        {headlineMetric.value} {headlineMetric.label}
                      </div>
                      {headlineMetric.context && (
                        <div className="text-xs text-[#7f8796]">
                          {headlineMetric.context}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#cfd4dc]/12 bg-[#171a22] px-2 py-0.5 font-mono text-xs text-[#e5e7eb]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section id="section-skills" className="scroll-mt-20 space-y-4">
          <div className="flex items-baseline justify-between border-b border-[#cfd4dc]/15 pb-3">
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#f3f4f6]">
              Tools &amp; Stack
            </h2>
            <span className="font-mono text-xs text-[#7f8796] tabular-nums">
              {skillContexts.length} total
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={selectedCategoryId === null}
              onClick={() => setSelectedCategoryId(null)}
              className={`min-h-[36px] cursor-pointer rounded-full border px-3 py-1 text-xs font-medium ${
                selectedCategoryId === null
                  ? "border-[#dca038] bg-[#dca038]/20 text-[#f3f4f6]"
                  : "border-[#cfd4dc]/15 bg-[#111319] text-[#7f8796]"
              }`}
            >
              All
            </button>
            {resumeData.skills.map((group) => (
              <button
                key={group.id}
                type="button"
                aria-pressed={selectedCategoryId === group.id}
                onClick={() =>
                  setSelectedCategoryId(
                    selectedCategoryId === group.id ? null : group.id
                  )
                }
                className={`min-h-[36px] cursor-pointer rounded-full border px-3 py-1 text-xs font-medium ${
                  selectedCategoryId === group.id
                    ? "border-[#dca038] bg-[#dca038]/15 text-[#f3f4f6]"
                    : "border-[#cfd4dc]/15 bg-[#111319] text-[#adb4c0]"
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>

          {activeSkillInfo && (
            <div className="glass-panel rounded-xl p-4 text-xs">
              <span className="font-semibold text-[#dca038]">
                {activeSkillInfo.name}
              </span>{" "}
              <span className="text-[#7f8796]">
                ({activeSkillInfo.categoryName})
              </span>{" "}
              — Used in: {activeSkillInfo.appliedIn.join(", ")}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {visibleGroups.map((group) => {
              const color = SKILL_CATEGORY_COLORS[group.id] ?? "#dca038";
              return (
                <div key={group.id} className="glass-panel rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f3f4f6]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span>{group.category}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const id = `${group.id}:${skill}`;
                      const isSelected = selectedSkillId === id;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() =>
                            setSelectedSkillId(isSelected ? null : id)
                          }
                          className={`min-h-[34px] cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                            isSelected
                              ? "border-[#dca038] bg-[#dca038]/15 text-[#f3f4f6]"
                              : "border-[#cfd4dc]/15 bg-[#171a22] text-[#e5e7eb] hover:border-[#dca038]/55"
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="section-contact" className="scroll-mt-20">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#f3f4f6]">
              Get in Touch
            </h2>
            <p className="mt-2 text-sm text-[#adb4c0]">
              Based in {resumeData.bio.location}. Open to Python backend and
              applied AI engineering roles.
            </p>
            <div className="mt-4 flex flex-col gap-2 rounded-xl border border-[#cfd4dc]/15 bg-[#111319] p-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="truncate font-mono text-sm text-[#f3f4f6]">
                {resumeData.bio.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#dca038] px-3.5 py-2 text-xs font-semibold text-[#101217]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {resumeData.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={
                    link.id === "email" || link.id === "phone"
                      ? undefined
                      : "_blank"
                  }
                  rel={
                    link.id === "email" || link.id === "phone"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#cfd4dc]/12 bg-[#13161d] px-3.5 py-2.5 text-xs text-[#e5e7eb]"
                >
                  {link.id === "github" ? (
                    <Github className="h-4 w-4 shrink-0 text-[#dca038]" />
                  ) : link.id === "linkedin" ? (
                    <Linkedin className="h-4 w-4 shrink-0 text-[#dca038]" />
                  ) : link.id === "phone" ? (
                    <Phone className="h-4 w-4 shrink-0 text-[#adb4c0]" />
                  ) : (
                    <Mail className="h-4 w-4 shrink-0 text-[#dca038]" />
                  )}
                  <span className="truncate">{link.displayValue}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ProjectDetailDrawer />
    </div>
  );
}
