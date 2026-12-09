import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AtmosphereShaderProps {
  scrollRef: MutableRefObject<number>;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    // Subtle photographic studio cyclorama gradient shifting softly with scroll
    float spotA = 1.0 - smoothstep(0.05, 0.92, length(uv - vec2(0.68, 0.56 - uScroll * 0.08)));
    float spotB = 1.0 - smoothstep(0.1, 0.95, length(uv - vec2(0.22, 0.25)));

    vec3 col = mix(uColorA, uColorB, spotA * 0.72 + spotB * 0.22);
    col = mix(col, uColorC, pow(spotA, 2.2) * 0.32);

    float dither = (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
    gl_FragColor = vec4(col + dither, 1.0);
  }
`;

/**
 * Quiet studio cyclorama backdrop with subtle key-light falloff.
 */
export function AtmosphereShader({ scrollRef }: AtmosphereShaderProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uColorA: { value: new THREE.Color("#090a0d") },
      uColorB: { value: new THREE.Color("#13161d") },
      uColorC: { value: new THREE.Color("#211b13") },
    }),
    []
  );

  useEffect(() => {
    return () => {
      materialRef.current?.dispose();
    };
  }, []);

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    materialRef.current.uniforms.uScroll.value = scrollRef.current;
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
