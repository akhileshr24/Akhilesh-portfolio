import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { SECTION_ANCHOR_POSITIONS } from "../../data/sceneConfig";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { buildSkillsConstellation } from "../../utils/fibonacciSphere";

/**
 * 3D Fibonacci sphere constellation using smooth high-subdivision metallic/glass
 * pearls and smooth meridian rings instead of jagged wireframe cages.
 */
export function SkillsConstellation3D() {
  const constellation = useMemo(() => buildSkillsConstellation(), []);
  const groupRef = useRef<THREE.Group>(null);
  const sharedPearlGeo = useMemo(() => new THREE.SphereGeometry(0.115, 32, 32), []);

  const hoveredSkillId = usePortfolioStore((s) => s.hoveredSkillId);
  const selectedCategoryId = usePortfolioStore((s) => s.selectedCategoryId);
  const setHoveredSkillId = usePortfolioStore((s) => s.setHoveredSkillId);

  const hoveredNode = useMemo(
    () => constellation.nodes.find((n) => n.skill.id === hoveredSkillId) ?? null,
    [constellation.nodes, hoveredSkillId]
  );

  const activeCategoryId = hoveredNode?.skill.categoryId ?? selectedCategoryId;

  const edgesGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(constellation.edges, 3)
    );
    return geo;
  }, [constellation.edges]);

  useEffect(() => {
    return () => {
      sharedPearlGeo.dispose();
      edgesGeometry.dispose();
    };
  }, [sharedPearlGeo, edgesGeometry]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!hoveredSkillId) {
      groupRef.current.rotation.y += Math.min(delta, 0.1) * 0.09;
    }
  });

  return (
    <group position={SECTION_ANCHOR_POSITIONS.skillsOrigin}>
      <group ref={groupRef}>
        <lineSegments geometry={edgesGeometry}>
          <lineBasicMaterial
            color="#dca038"
            transparent
            opacity={activeCategoryId ? 0.16 : 0.34}
          />
        </lineSegments>

        {/* Smooth brushed-metal inner meridian arcs */}
        <mesh rotation={[0.4, 0.2, 0]}>
          <torusGeometry args={[2.55, 0.009, 16, 128]} />
          <meshStandardMaterial
            color="#4b5260"
            metalness={0.88}
            roughness={0.28}
            transparent
            opacity={0.45}
          />
        </mesh>
        <mesh rotation={[-0.7, 0.6, 0.3]}>
          <torusGeometry args={[2.55, 0.009, 16, 128]} />
          <meshStandardMaterial
            color="#4b5260"
            metalness={0.88}
            roughness={0.28}
            transparent
            opacity={0.45}
          />
        </mesh>

        {constellation.nodes.map((node) => {
          const isHovered = node.skill.id === hoveredSkillId;
          const isCategoryMatch =
            !activeCategoryId || node.skill.categoryId === activeCategoryId;
          const scale = isHovered ? 1.7 : isCategoryMatch ? 1.15 : 0.72;

          return (
            <group key={node.skill.id} position={node.position}>
              <mesh
                geometry={sharedPearlGeo}
                scale={scale}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredSkillId(node.skill.id);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHoveredSkillId(null);
                  document.body.style.cursor = "auto";
                }}
              >
                <meshPhysicalMaterial
                  color={isCategoryMatch ? node.skill.color : "#343944"}
                  emissive={node.skill.color}
                  emissiveIntensity={
                    isHovered ? 1.6 : isCategoryMatch ? 0.55 : 0.06
                  }
                  roughness={0.18}
                  metalness={0.82}
                  clearcoat={0.85}
                  transparent
                  opacity={isCategoryMatch ? 1 : 0.34}
                />
              </mesh>

              {(isHovered ||
                (selectedCategoryId !== null &&
                  node.skill.categoryId === selectedCategoryId)) && (
                <Html
                  position={[0, 0.24, 0]}
                  center
                  style={{ pointerEvents: "none" }}
                >
                  <div className="whitespace-nowrap rounded-md border border-[#cfd4dc]/25 bg-[#101217]/95 px-2 py-0.5 font-mono text-[10px] font-medium text-[#f3f4f6] shadow-lg">
                    {node.skill.name}
                  </div>
                </Html>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}
