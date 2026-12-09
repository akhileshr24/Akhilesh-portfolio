import { useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { resumeData } from "../../data/resume";
import {
  CAMERA_POSITION_CURVE,
  CAMERA_TARGET_CURVE,
  PROJECT_MONOLITH_OFFSETS,
} from "../../data/sceneConfig";
import type { PointerNDC } from "../../hooks/usePointerParallax";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { dampVector3 } from "../../utils/math";

interface CameraRigProps {
  scrollRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<PointerNDC>;
}

/**
 * Drives the Three.js camera along the Catmull-Rom scroll spline and smoothly
 * transitions into close-up inspection framing when a project monolith is selected.
 */
export function CameraRig({ scrollRef, pointerRef }: CameraRigProps) {
  const { camera } = useThree();
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);

  const desiredPos = useRef(new THREE.Vector3(0, 0.15, 7.4));
  const desiredTarget = useRef(new THREE.Vector3(0.45, 0, 0));
  const currentTarget = useRef(new THREE.Vector3(0.45, 0, 0));

  useFrame((_, delta) => {
    if (selectedProjectId) {
      const idx = resumeData.projects.findIndex(
        (p) => p.id === selectedProjectId
      );
      const offset = PROJECT_MONOLITH_OFFSETS[idx >= 0 ? idx : 0];
      desiredPos.current.set(
        offset[0] + 1.45 + pointerRef.current.x * 0.1,
        offset[1] + 0.08 + pointerRef.current.y * 0.08,
        offset[2] + 6.2
      );
      desiredTarget.current.set(offset[0] + 1.35, offset[1], offset[2]);
    } else {
      const t = Math.min(Math.max(scrollRef.current, 0), 1);
      CAMERA_POSITION_CURVE.getPointAt(t, desiredPos.current);
      CAMERA_TARGET_CURVE.getPointAt(t, desiredTarget.current);

      desiredPos.current.x += pointerRef.current.x * 0.28;
      desiredPos.current.y += pointerRef.current.y * 0.18;
    }

    const damping = selectedProjectId ? 5.5 : 4.2;
    dampVector3(camera.position, desiredPos.current, damping, delta);
    dampVector3(currentTarget.current, desiredTarget.current, damping, delta);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
