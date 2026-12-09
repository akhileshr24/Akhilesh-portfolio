import { useEffect, useRef } from "react";

export interface PointerNDC {
  x: number;
  y: number;
}

/**
 * Tracks normalized pointer position in [-1, 1] range inside a mutable ref
 * so 3D parallax can run inside useFrame without React re-renders.
 */
export function usePointerParallax(enabled: boolean) {
  const pointerRef = useRef<PointerNDC>({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handleLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled]);

  return pointerRef;
}
