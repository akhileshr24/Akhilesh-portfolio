import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

interface PreloaderProps {
  ready: boolean;
}

/**
 * Minimal architectural preloader tracking Three.js asset/shader readiness
 * and fading out cleanly once the WebGL scene is compiled.
 */
export function Preloader({ ready }: PreloaderProps) {
  const { progress, active } = useProgress();
  const [dismissed, setDismissed] = useState(false);

  const effectiveProgress = ready && !active ? 100 : Math.max(12, Math.round(progress));

  useEffect(() => {
    if (!ready || active) return;
    const timer = window.setTimeout(() => setDismissed(true), 360);
    return () => window.clearTimeout(timer);
  }, [ready, active]);

  if (dismissed) return null;

  return (
    <div
      aria-hidden={ready && !active}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090a0d] transition-opacity duration-300 ${
        ready && !active ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-60 space-y-3 text-center">
        <div className="flex items-center justify-between font-mono text-xs text-[#adb4c0] tabular-nums">
          <span>Akhilesh R</span>
          <span>{effectiveProgress}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#1e2128]">
          <div
            className="h-full bg-[#dca038] transition-all duration-200"
            style={{ width: `${effectiveProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
