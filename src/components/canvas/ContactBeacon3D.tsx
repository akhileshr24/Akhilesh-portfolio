import { useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { SECTION_ANCHOR_POSITIONS } from "../../data/sceneConfig";
import type { PointerNDC } from "../../hooks/usePointerParallax";
import { dampEuler } from "../../utils/math";

interface ContactBeacon3DProps {
  pointerRef: MutableRefObject<PointerNDC>;
}

/**
 * Closing realistic glass-and-brass gyroscopic orb matching the Hero & Timeline
 * orbital aesthetic.
 */
export function ContactBeacon3D({ pointerRef }: ContactBeacon3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    if (groupRef.current) {
      dampEuler(
        groupRef.current.rotation,
        pointerRef.current.y * 0.2,
        pointerRef.current.x * 0.28 + state.clock.elapsedTime * 0.14,
        0,
        4,
        dt
      );
    }
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z -= dt * 0.28;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.x += dt * 0.22;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.05;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={SECTION_ANCHOR_POSITIONS.contactBeacon}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.24}>
        <group ref={groupRef}>
          {/* Glowing warm-amber nucleus */}
          <mesh ref={coreRef}>
            <sphereGeometry args={[0.52, 48, 48]} />
            <meshStandardMaterial
              color="#dca038"
              emissive="#dca038"
              emissiveIntensity={1.25}
              roughness={0.22}
              metalness={0.65}
            />
          </mesh>

          {/* Outer refractive clearcoat glass sphere */}
          <mesh>
            <sphereGeometry args={[0.92, 64, 64]} />
            <meshPhysicalMaterial
              color="#dbe2ee"
              roughness={0.06}
              metalness={0.08}
              transparent
              opacity={0.36}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </mesh>

          {/* Brushed brass inner gimbal ring */}
          <mesh ref={ringInnerRef} rotation={[0.5, 0.25, 0]}>
            <torusGeometry args={[1.28, 0.024, 24, 128]} />
            <meshStandardMaterial
              color="#dca038"
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>

          {/* Brushed titanium outer bezel ring */}
          <mesh ref={ringOuterRef} rotation={[Math.PI / 2.3, -0.2, 0]}>
            <torusGeometry args={[1.62, 0.018, 24, 140]} />
            <meshStandardMaterial
              color="#b8c0cc"
              metalness={0.9}
              roughness={0.22}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
