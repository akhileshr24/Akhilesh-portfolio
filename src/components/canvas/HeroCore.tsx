import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { SECTION_ANCHOR_POSITIONS } from "../../data/sceneConfig";
import type { PointerNDC } from "../../hooks/usePointerParallax";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { dampEuler } from "../../utils/math";

interface HeroCoreProps {
  pointerRef: MutableRefObject<PointerNDC>;
}

const CORE_VERT = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(vViewDir);
    float ndv = clamp(dot(n, v), 0.0, 1.0);

    float flow = noise(vLocalPos * 3.4 + vec3(uTime * 0.25, -uTime * 0.18, uTime * 0.14));
    float swirl = noise(vLocalPos * 6.5 - vec3(flow * 1.4));
    float fresnel = pow(1.0 - ndv, 2.4);

    vec3 deepObsidian = vec3(0.05, 0.055, 0.075);
    vec3 warmAmber = vec3(0.95, 0.62, 0.20);
    vec3 hotGold = vec3(1.45, 1.05, 0.52);

    vec3 col = mix(deepObsidian, warmAmber, smoothstep(0.32, 0.82, flow * 0.6 + swirl * 0.4));
    col += hotGold * fresnel * 0.85;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Realistic Glass & Machined-Metal Armillary Orb centerpiece beside the Hero
 * card: refractive dark-glass shell over a warm molten-amber core, encircled
 * by high-subdivision brushed titanium & brass gimbal rings with instanced ticks.
 */
export function HeroCore({ pointerRef }: HeroCoreProps) {
  const qualityTier = usePortfolioStore((s) => s.qualityTier);
  const parallaxGroup = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const coreMatRef = useRef<THREE.ShaderMaterial>(null);

  const tickCount = 36;

  const coreUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useEffect(() => {
    if (!ticksRef.current) return;
    const dummy = new THREE.Object3D();
    const radius = 2.34;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle);
      const isMajor = i % 3 === 0;
      dummy.scale.set(isMajor ? 1.55 : 0.9, 1, 1);
      dummy.updateMatrix();
      ticksRef.current.setMatrixAt(i, dummy.matrix);
    }
    ticksRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useEffect(() => {
    return () => {
      coreMatRef.current?.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    if (parallaxGroup.current) {
      dampEuler(
        parallaxGroup.current.rotation,
        pointerRef.current.y * 0.22,
        pointerRef.current.x * 0.3,
        0,
        5,
        dt
      );
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.13;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += dt * 0.1;
    }
    if (coreMatRef.current) {
      coreMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group position={SECTION_ANCHOR_POSITIONS.heroCore}>
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.22}>
        <group ref={parallaxGroup}>
          {/* Inner glowing procedural molten-amber core */}
          <mesh>
            <sphereGeometry args={[0.78, 64, 64]} />
            <shaderMaterial
              ref={coreMatRef}
              vertexShader={CORE_VERT}
              fragmentShader={CORE_FRAG}
              uniforms={coreUniforms}
            />
          </mesh>

          {/* Outer high-resolution refractive crystal glass lens */}
          <mesh>
            <sphereGeometry args={[1.18, 64, 64]} />
            {qualityTier === "high" ? (
              <meshPhysicalMaterial
                color="#dbe2ee"
                roughness={0.05}
                metalness={0.05}
                transmission={0.86}
                thickness={1.4}
                ior={1.52}
                clearcoat={1}
                clearcoatRoughness={0.04}
                attenuationColor="#1a1d26"
                attenuationDistance={2.2}
              />
            ) : (
              <meshPhysicalMaterial
                color="#1c202a"
                roughness={0.08}
                metalness={0.2}
                transparent
                opacity={0.48}
                clearcoat={1}
              />
            )}
          </mesh>

          {/* Ring A: Machined brushed-brass inner gimbal + satellite sphere */}
          <group ref={ringARef} rotation={[Math.PI / 3.1, 0.38, 0]}>
            <mesh>
              <torusGeometry args={[1.64, 0.032, 28, 140]} />
              <meshStandardMaterial
                color="#dca038"
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>
            <mesh position={[1.64, 0, 0]}>
              <sphereGeometry args={[0.075, 24, 24]} />
              <meshStandardMaterial
                color="#f3f4f6"
                metalness={0.9}
                roughness={0.14}
              />
            </mesh>
          </group>

          {/* Ring B: Brushed titanium mid ring */}
          <group ref={ringBRef} rotation={[-Math.PI / 4.2, -0.45, 0.32]}>
            <mesh>
              <torusGeometry args={[1.98, 0.026, 28, 160]} />
              <meshStandardMaterial
                color="#b8c0cc"
                metalness={0.92}
                roughness={0.22}
              />
            </mesh>
            <mesh position={[0, -1.98, 0]}>
              <sphereGeometry args={[0.065, 24, 24]} />
              <meshStandardMaterial
                color="#dca038"
                emissive="#dca038"
                emissiveIntensity={0.85}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          </group>

          {/* Ring C: Outer precision bezel with 36 instanced degree markers */}
          <group ref={ringCRef} rotation={[0.28, 0.22, -0.18]}>
            <mesh>
              <torusGeometry args={[2.34, 0.018, 24, 160]} />
              <meshStandardMaterial
                color="#6f7785"
                metalness={0.9}
                roughness={0.26}
              />
            </mesh>
            <instancedMesh ref={ticksRef} args={[undefined, undefined, tickCount]}>
              <boxGeometry args={[0.065, 0.014, 0.025]} />
              <meshStandardMaterial
                color="#dca038"
                metalness={0.9}
                roughness={0.2}
              />
            </instancedMesh>
          </group>
        </group>
      </Float>
    </group>
  );
}
