import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { TIMELINE_TYPE_COLORS } from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { getTimelineMilestones } from "../../utils/resumeSelectors";
import { dampVector3 } from "../../utils/math";

const STATION_COORDS: [number, number, number][] = [
  [0.75, -9.1, 0.3],
  [1.55, -10.1, -0.45],
  [2.4, -11.0, 0.55],
  [1.7, -12.0, -0.25],
  [2.55, -12.9, 0.45],
];

const SPINE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SPINE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uActiveFrac;
  uniform vec3 uBaseColor;
  uniform vec3 uPulseColor;
  varying vec2 vUv;

  void main() {
    float head = fract(uTime * 0.22);
    float d = abs(vUv.x - head);
    d = min(d, 1.0 - d);
    float pulse = exp(-d * 18.0);
    float focusGlow = exp(-abs(vUv.x - uActiveFrac) * 8.0) * 0.55;
    vec3 col = mix(uBaseColor, uPulseColor, clamp(pulse * 0.85 + focusGlow, 0.0, 1.0));
    float alpha = 0.42 + pulse * 0.45 + focusGlow * 0.3;
    gl_FragColor = vec4(col * (1.0 + pulse * 0.55), alpha);
  }
`;

/**
 * Smooth scroll-driven trajectory with 5 realistic glass-and-metal gyro orbs
 * matching the Hero armillary orb material language.
 */
export function ExperienceTimeline3D() {
  const milestones = useMemo(() => getTimelineMilestones(), []);
  const { camera } = useThree();
  const activeMilestoneIndex = usePortfolioStore((s) => s.activeMilestoneIndex);
  const setActiveMilestoneIndex = usePortfolioStore(
    (s) => s.setActiveMilestoneIndex
  );
  const activeSection = usePortfolioStore((s) => s.activeSection);

  const stationRefs = useRef<(THREE.Group | null)[]>([]);
  const ringOuterRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringInnerRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lastTrackedIndex = useRef(activeMilestoneIndex);
  const lastScrollY = useRef(
    typeof window !== "undefined" ? window.scrollY : 0
  );
  const spineMatRef = useRef<THREE.ShaderMaterial>(null);
  const scaleTarget = useRef(new THREE.Vector3());

  const tubeGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      STATION_COORDS.map((pos) => new THREE.Vector3(...pos))
    );
    return new THREE.TubeGeometry(curve, 128, 0.026, 20, false);
  }, []);

  const coreGeo = useMemo(() => new THREE.SphereGeometry(0.21, 40, 40), []);
  const glassGeo = useMemo(() => new THREE.SphereGeometry(0.32, 48, 48), []);
  const outerRingGeo = useMemo(
    () => new THREE.TorusGeometry(0.54, 0.018, 20, 96),
    []
  );
  const innerRingGeo = useMemo(
    () => new THREE.TorusGeometry(0.42, 0.014, 20, 80),
    []
  );

  const spineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uActiveFrac: { value: 1.0 },
      uBaseColor: { value: new THREE.Color("#6b7280") },
      uPulseColor: { value: new THREE.Color("#dca038") },
    }),
    []
  );

  useEffect(() => {
    return () => {
      tubeGeometry.dispose();
      coreGeo.dispose();
      glassGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      spineMatRef.current?.dispose();
    };
  }, [tubeGeometry, coreGeo, glassGeo, outerRingGeo, innerRingGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);

    const currentScrollY = window.scrollY;
    const isActivelyScrolling =
      Math.abs(currentScrollY - lastScrollY.current) > 1.5;
    lastScrollY.current = currentScrollY;

    if (activeSection === "timeline" && isActivelyScrolling) {
      let closestIdx = 0;
      let closestDist = Infinity;
      for (let i = 0; i < STATION_COORDS.length; i++) {
        const dist = Math.abs(camera.position.y - STATION_COORDS[i][1]);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }
      if (closestIdx !== lastTrackedIndex.current) {
        lastTrackedIndex.current = closestIdx;
        setActiveMilestoneIndex(closestIdx);
      }
    }

    if (spineMatRef.current) {
      spineMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      const targetFrac =
        activeMilestoneIndex / Math.max(milestones.length - 1, 1);
      spineMatRef.current.uniforms.uActiveFrac.value = THREE.MathUtils.lerp(
        spineMatRef.current.uniforms.uActiveFrac.value,
        targetFrac,
        dt * 5
      );
    }

    stationRefs.current.forEach((group, idx) => {
      if (!group) return;
      const isSelected = idx === activeMilestoneIndex;
      const s = isSelected ? 1.35 : 0.92;
      scaleTarget.current.set(s, s, s);
      dampVector3(group.scale, scaleTarget.current, 6, dt);
    });

    ringOuterRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const speed = idx === activeMilestoneIndex ? 0.55 : 0.18;
      ring.rotation.z += dt * speed;
    });

    ringInnerRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const speed = idx === activeMilestoneIndex ? 0.42 : 0.14;
      ring.rotation.y -= dt * speed;
    });
  });

  return (
    <group>
      <mesh geometry={tubeGeometry}>
        <shaderMaterial
          ref={spineMatRef}
          vertexShader={SPINE_VERT}
          fragmentShader={SPINE_FRAG}
          uniforms={spineUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {milestones.map((milestone, idx) => {
        const coords = STATION_COORDS[idx] ?? [1.5, -11.0, 0];
        const color = TIMELINE_TYPE_COLORS[milestone.type];
        const isActive = idx === activeMilestoneIndex;

        return (
          <group
            key={milestone.id}
            position={coords}
            ref={(el) => {
              stationRefs.current[idx] = el;
            }}
            onClick={(e) => {
              e.stopPropagation();
              lastTrackedIndex.current = idx;
              setActiveMilestoneIndex(idx);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            {/* Glowing inner filament core */}
            <mesh geometry={coreGeo}>
              <meshStandardMaterial
                color={isActive ? color : "#272b36"}
                emissive={color}
                emissiveIntensity={isActive ? 1.35 : 0.28}
                roughness={0.25}
                metalness={0.6}
              />
            </mesh>

            {/* Clearcoat outer glass lens shell */}
            <mesh geometry={glassGeo}>
              <meshPhysicalMaterial
                color="#cfd4dc"
                roughness={0.08}
                metalness={0.12}
                transparent
                opacity={0.34}
                clearcoat={1}
                clearcoatRoughness={0.06}
              />
            </mesh>

            {/* Inner metallic gimbal ring */}
            <mesh
              ref={(el) => {
                ringInnerRefs.current[idx] = el;
              }}
              geometry={innerRingGeo}
              rotation={[0.45, 0.3, 0]}
            >
              <meshStandardMaterial
                color={isActive ? color : "#8f98a8"}
                metalness={0.92}
                roughness={0.2}
              />
            </mesh>

            {/* Outer precision bezel ring */}
            <mesh
              ref={(el) => {
                ringOuterRefs.current[idx] = el;
              }}
              geometry={outerRingGeo}
              rotation={[Math.PI / 2.6, -0.25, 0]}
            >
              <meshStandardMaterial
                color={isActive ? "#dca038" : "#6f7785"}
                metalness={0.9}
                roughness={0.22}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
