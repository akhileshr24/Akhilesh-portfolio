import { useEffect, useState } from "react";

export interface DeviceCapability {
  isMobileViewport: boolean;
  prefersReducedMotion: boolean;
  hasWebGL: boolean;
  isLowPower: boolean;
  shouldUseFallback2D: boolean;
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2");
    if (gl2) return true;
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Evaluates viewport dimensions, reduced-motion preference, hardware concurrency,
 * and WebGL availability to pick between the 3D scene and 2D touch-friendly fallback.
 */
export function useDeviceCapability(force2DMode: boolean): DeviceCapability {
  const [state, setState] = useState<Omit<DeviceCapability, "shouldUseFallback2D">>(() => {
    const isMobileViewport =
      typeof window !== "undefined" ? window.innerWidth < 768 : false;
    const prefersReducedMotion =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    const cores =
      typeof navigator !== "undefined" ? navigator.hardwareConcurrency ?? 4 : 4;
    const isLowPower = cores <= 2;
    const hasWebGL =
      typeof document !== "undefined" ? detectWebGLSupport() : true;

    return {
      isMobileViewport,
      prefersReducedMotion,
      hasWebGL,
      isLowPower,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setState((prev) => ({
        ...prev,
        isMobileViewport: window.innerWidth < 768,
        prefersReducedMotion: motionQuery.matches,
      }));
    };

    window.addEventListener("resize", update, { passive: true });
    motionQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  const shouldUseFallback2D =
    force2DMode ||
    state.isMobileViewport ||
    state.prefersReducedMotion ||
    !state.hasWebGL ||
    state.isLowPower;

  return {
    ...state,
    shouldUseFallback2D,
  };
}
