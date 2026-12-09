import { Suspense, type MutableRefObject } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  PerformanceMonitor,
} from "@react-three/drei";
import * as THREE from "three";
import { VOID_BG } from "../../data/sceneConfig";
import type { PointerNDC } from "../../hooks/usePointerParallax";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { AmbientField } from "./AmbientField";
import { AtmosphereShader } from "./AtmosphereShader";
import { CameraRig } from "./CameraRig";
import { ContactBeacon3D } from "./ContactBeacon3D";
import { ExperienceTimeline3D } from "./ExperienceTimeline3D";
import { HeroCore } from "./HeroCore";
import { PostProcessing } from "./PostProcessing";
import { ProjectsShowcase3D } from "./ProjectsShowcase3D";
import { SkillsConstellation3D } from "./SkillsConstellation3D";

interface PortfolioCanvasProps {
  scrollRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<PointerNDC>;
  onReady?: () => void;
}

/**
 * Root WebGL canvas hosting the realistic glass-and-metal 3D portfolio scene,
 * ACES Filmic tone mapping, softbox studio reflections, and adaptive DPR.
 */
export function PortfolioCanvas({
  scrollRef,
  pointerRef,
  onReady,
}: PortfolioCanvasProps) {
  const qualityTier = usePortfolioStore((s) => s.qualityTier);
  const setQualityTier = usePortfolioStore((s) => s.setQualityTier);
  const setSelectedProjectId = usePortfolioStore((s) => s.setSelectedProjectId);

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={qualityTier === "high" ? [1, 2] : [1, 1.25]}
        camera={{ fov: 44, near: 0.1, far: 120, position: [0, 0.15, 7.4] }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={() => {
          onReady?.();
        }}
        onPointerMissed={() => {
          setSelectedProjectId(null);
        }}
      >
        <color attach="background" args={[VOID_BG]} />
        <fog attach="fog" args={[VOID_BG, 14, 38]} />

        <PerformanceMonitor
          onDecline={() => setQualityTier("medium")}
          onIncline={() => setQualityTier("high")}
        />

        {/* High-contrast studio lighting & HDR reflection softboxes */}
        <ambientLight intensity={0.28} color="#e5e7eb" />
        <directionalLight
          position={[6, 8, 6]}
          intensity={1.7}
          color="#fff7ea"
        />
        <pointLight
          position={[-6, -2, 3]}
          intensity={1.35}
          color="#cbd5e1"
        />
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#ffffff"
            position={[0, 6, 3]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[9, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#ffe9c4"
            position={[6, 2, 4]}
            scale={[6, 5, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#dca038"
            position={[-4, 3, -3]}
            scale={[5, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#94a3b8"
            position={[-6, -2, 2]}
            scale={[6, 4, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <AtmosphereShader scrollRef={scrollRef} />
          <CameraRig scrollRef={scrollRef} pointerRef={pointerRef} />
          <AmbientField />
          <HeroCore pointerRef={pointerRef} />
          <ExperienceTimeline3D />
          <ProjectsShowcase3D />
          <SkillsConstellation3D />
          <ContactBeacon3D pointerRef={pointerRef} />
          <PostProcessing />
        </Suspense>
      </Canvas>
    </div>
  );
}
