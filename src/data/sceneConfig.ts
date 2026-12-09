import * as THREE from "three";

export type SectionId = "hero" | "timeline" | "projects" | "skills" | "contact";

export interface SectionDefinition {
  id: SectionId;
  label: string;
  anchor: number;
}

export const VOID_BG = "#090a0d";
export const PRIMARY_ACCENT = "#dca038";
export const SECONDARY_METAL = "#9aa3b2";

export const SECTIONS: SectionDefinition[] = [
  { id: "hero", label: "Overview", anchor: 0.0 },
  { id: "timeline", label: "Journey", anchor: 0.25 },
  { id: "projects", label: "Projects", anchor: 0.5 },
  { id: "skills", label: "Skills", anchor: 0.75 },
  { id: "contact", label: "Contact", anchor: 1.0 },
];

export const SECTION_ANCHOR_POSITIONS = {
  heroCore: [2.05, 0.05, 0] as [number, number, number],
  timelineOrigin: [0, -11.0, 0] as [number, number, number],
  projectsOrigin: [0, -22.0, 0] as [number, number, number],
  skillsOrigin: [1.1, -33.0, 0] as [number, number, number],
  contactBeacon: [2.05, -43.8, -0.3] as [number, number, number],
};

export const PROJECT_MONOLITH_OFFSETS: [number, number, number][] = [
  [-2.15, -22.0, 0.2],
  [2.15, -22.0, 0.2],
];

export const PROJECT_ACCENT_COLORS: Record<string, string> = {
  "intelligent-it-support": "#dca038",
  "hybrid-rag-system": "#b4bcc8",
};

export const SKILL_CATEGORY_COLORS: Record<string, string> = {
  programming: "#dca038",
  backend: "#c8a96e",
  "llm-and-agents": "#e6b458",
  "rag-and-retrieval": "#b8c0cc",
  "evaluation-and-testing": "#d4973b",
  frontend: "#9aa3b2",
  tools: "#858e9e",
  "ai-coding-assistants": "#c99b52",
};

export const TIMELINE_TYPE_COLORS = {
  experience: "#dca038",
  publication: "#e6b458",
  certification: "#b8c0cc",
  education: "#8f98a8",
} as const;

export const CAMERA_POSITION_CURVE = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.15, 7.4),
  new THREE.Vector3(0.15, -10.9, 7.4),
  new THREE.Vector3(0, -22.0, 8.2),
  new THREE.Vector3(-0.25, -33.0, 8.8),
  new THREE.Vector3(0, -43.8, 6.9),
]);

export const CAMERA_TARGET_CURVE = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.45, 0, 0),
  new THREE.Vector3(0.25, -11.0, 0),
  new THREE.Vector3(0, -22.0, 0),
  new THREE.Vector3(0.6, -33.0, 0),
  new THREE.Vector3(0.45, -43.8, -0.2),
]);
