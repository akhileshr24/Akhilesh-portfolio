import {
  Bloom,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { usePortfolioStore } from "../../store/usePortfolioStore";

/**
 * Subtle studio post-processing: crisp high-threshold bloom, light film grain,
 * and gentle optical vignette.
 */
export function PostProcessing() {
  const qualityTier = usePortfolioStore((s) => s.qualityTier);

  if (qualityTier !== "high") {
    return null;
  }

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={1.15}
        luminanceSmoothing={0.28}
        intensity={0.22}
      />
      <Noise opacity={0.015} blendFunction={BlendFunction.SOFT_LIGHT} />
      <Vignette eskil={false} offset={0.26} darkness={0.38} />
    </EffectComposer>
  );
}
