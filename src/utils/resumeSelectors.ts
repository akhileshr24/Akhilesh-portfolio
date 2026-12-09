import { resumeData, type ProjectItem } from "../data/resume";
import { SKILL_CATEGORY_COLORS } from "../data/sceneConfig";

export type MilestoneType =
  | "experience"
  | "publication"
  | "certification"
  | "education";

export interface TimelineMilestone {
  id: string;
  type: MilestoneType;
  badgeLabel: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  highlights: string[];
  url?: string;
  urlLabel?: string;
}

export interface SkillContextInfo {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  color: string;
  appliedIn: string[];
}

/**
 * Combines experience, education, publications, and certifications from resumeData
 * into a chronological sequence for the 3D orbital timeline.
 */
export function getTimelineMilestones(): TimelineMilestone[] {
  const educationItems: TimelineMilestone[] = resumeData.education.map((edu) => ({
    id: edu.id,
    type: "education",
    badgeLabel: "Education",
    title: edu.degree,
    organization: edu.institution,
    period: edu.period,
    highlights: [`CGPA: ${edu.cgpa}`, "Computer Science & Engineering foundation"],
  }));

  const certItems: TimelineMilestone[] = resumeData.certifications.map((cert) => ({
    id: cert.id,
    type: "certification",
    badgeLabel: "Certification",
    title: cert.title,
    organization: cert.issuer ?? "Google for Education",
    period: cert.date,
    highlights: [
      cert.issuer
        ? `Issued by ${cert.issuer} (${cert.date})`
        : `Completed in ${cert.date}`,
    ],
  }));

  const publicationItems: TimelineMilestone[] = resumeData.publications.map((pub) => ({
    id: pub.id,
    type: "publication",
    badgeLabel: "Publication",
    title: pub.title,
    organization: `${pub.role}, ${pub.venue}`,
    period: pub.date,
    location: pub.location,
    highlights: [`Published at ${pub.publisherLabel} (${pub.location})`],
    url: pub.url,
    urlLabel: `View on ${pub.publisherLabel}`,
  }));

  const experienceItems: TimelineMilestone[] = resumeData.experience.map((exp) => ({
    id: exp.id,
    type: "experience",
    badgeLabel: "Experience",
    title: exp.role,
    organization: exp.unit ? `${exp.company} — ${exp.unit}` : exp.company,
    period: exp.period,
    location: exp.location,
    highlights: exp.highlights,
  }));

  return [
    ...educationItems,
    ...certItems,
    ...publicationItems,
    ...experienceItems,
  ];
}

const SKILL_ALIASES: Record<string, string[]> = {
  "Groq API": ["groq"],
  "REST APIs": ["rest", "fastapi"],
  "LLM Integration": ["langgraph", "groq", "ragas"],
  "Prompt Engineering": ["langgraph", "query rewrites", "query rewriting", "ragas"],
  "Structured Outputs": ["langgraph", "relevance grading", "json"],
  "Hybrid Search": ["hybrid retrieval", "bm25", "rrf"],
  "Hit Rate@K": ["hit rate@4"],
  "Context Recall": ["context recall"],
  "Pytest": ["backend tests"],
  "Git": ["github"],
  "GitHub": ["github.com"],
  "SQL": ["sqlite", "sqlalchemy"],
  "Claude Code": ["ai-assisted development workflow"],
  "OpenCode": ["ai-assisted development workflow"],
  "Google Antigravity": ["ai-assisted development workflow"],
};

function matchesProject(project: ProjectItem, skillName: string): boolean {
  const lowerSkill = skillName.toLowerCase();
  if (project.techStack.some((t) => t.toLowerCase() === lowerSkill)) {
    return true;
  }
  const combinedText = [
    ...project.techStack,
    ...project.highlights,
    ...project.metrics.map((m) => m.label),
  ]
    .join(" ")
    .toLowerCase();

  if (combinedText.includes(lowerSkill)) {
    return true;
  }

  const aliases = SKILL_ALIASES[skillName] ?? [];
  return aliases.some((alias) => combinedText.includes(alias));
}

/**
 * Builds a complete skill-to-context lookup referencing real projects and experience
 * from resumeData instead of fabricated proficiency scores.
 */
export function getSkillContextList(): SkillContextInfo[] {
  const results: SkillContextInfo[] = [];

  for (const group of resumeData.skills) {
    const color = SKILL_CATEGORY_COLORS[group.id] ?? "#dca038";

    for (const skill of group.skills) {
      const appliedIn: string[] = [];

      for (const project of resumeData.projects) {
        if (matchesProject(project, skill)) {
          appliedIn.push(project.title);
        }
      }

      const lower = skill.toLowerCase();
      for (const exp of resumeData.experience) {
        const expBlob = `${exp.role} ${exp.highlights.join(" ")}`.toLowerCase();
        if (expBlob.includes(lower)) {
          appliedIn.push(`${exp.role} (${exp.company.split(" (")[0]})`);
        }
      }

      if (appliedIn.length === 0) {
        if (group.id === "ai-coding-assistants") {
          appliedIn.push("Day-to-day coding workflow");
        } else if (group.id === "tools") {
          appliedIn.push("Version control and container workflow");
        } else if (group.id === "backend") {
          appliedIn.push("Backend API services");
        } else {
          appliedIn.push(`${group.category} core stack`);
        }
      }

      results.push({
        id: `${group.id}:${skill}`,
        name: skill,
        categoryId: group.id,
        categoryName: group.category,
        color,
        appliedIn,
      });
    }
  }

  return results;
}
