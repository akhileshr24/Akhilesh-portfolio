import { useEffect, useRef } from "react";
import { SECTIONS, type SectionId } from "../data/sceneConfig";
import { usePortfolioStore } from "../store/usePortfolioStore";

/**
 * Tracks normalized window scroll progress (0..1) into a mutable ref for 60fps
 * R3F useFrame access, and syncs activeSection from visible DOM section positions.
 */
export function useScrollProgress(enabled: boolean) {
  const scrollRef = useRef(0);
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection);

  useEffect(() => {
    if (!enabled) return;

    let lastSection: SectionId = usePortfolioStore.getState().activeSection;

    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      scrollRef.current = progress;

      const viewportMid = window.innerHeight * 0.45;
      let matched: SectionId = SECTIONS[0].id;
      let bestDist = Infinity;

      for (const sec of SECTIONS) {
        const el = document.getElementById(`section-${sec.id}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const sectionMid = rect.top + rect.height / 2;
        const dist = Math.abs(sectionMid - viewportMid);
        if (dist < bestDist) {
          bestDist = dist;
          matched = sec.id;
        }
      }

      if (matched !== lastSection) {
        lastSection = matched;
        setActiveSection(matched);
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [enabled, setActiveSection]);

  return scrollRef;
}

/**
 * Smoothly scrolls the window to the target section element.
 */
export function scrollToSection(sectionId: SectionId): void {
  const targetElement = document.getElementById(`section-${sectionId}`);
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const section = SECTIONS.find((s) => s.id === sectionId);
  if (!section) return;
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  );
  window.scrollTo({
    top: section.anchor * maxScroll,
    behavior: "smooth",
  });
}
