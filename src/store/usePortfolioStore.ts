import { create } from "zustand";
import type { SectionId } from "../data/sceneConfig";

export type QualityTier = "high" | "medium";

interface PortfolioState {
  activeSection: SectionId;
  activeMilestoneIndex: number;
  selectedProjectId: string | null;
  hoveredProjectId: string | null;
  hoveredSkillId: string | null;
  selectedCategoryId: string | null;
  qualityTier: QualityTier;
  force2DMode: boolean;

  setActiveSection: (section: SectionId) => void;
  setActiveMilestoneIndex: (index: number) => void;
  setSelectedProjectId: (id: string | null) => void;
  setHoveredProjectId: (id: string | null) => void;
  setHoveredSkillId: (id: string | null) => void;
  setSelectedCategoryId: (id: string | null) => void;
  setQualityTier: (tier: QualityTier) => void;
  setForce2DMode: (force: boolean) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  activeSection: "hero",
  activeMilestoneIndex: 4,
  selectedProjectId: null,
  hoveredProjectId: null,
  hoveredSkillId: null,
  selectedCategoryId: null,
  qualityTier: "high",
  force2DMode: false,

  setActiveSection: (activeSection) => set({ activeSection }),
  setActiveMilestoneIndex: (activeMilestoneIndex) => set({ activeMilestoneIndex }),
  setSelectedProjectId: (selectedProjectId) => set({ selectedProjectId }),
  setHoveredProjectId: (hoveredProjectId) => set({ hoveredProjectId }),
  setHoveredSkillId: (hoveredSkillId) => set({ hoveredSkillId }),
  setSelectedCategoryId: (selectedCategoryId) => set({ selectedCategoryId }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setForce2DMode: (force2DMode) => set({ force2DMode }),
}));
