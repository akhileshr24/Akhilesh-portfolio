import * as THREE from "three";
import { resumeData } from "../data/resume";
import { getSkillContextList, type SkillContextInfo } from "./resumeSelectors";

export interface PositionedSkillNode {
  skill: SkillContextInfo;
  position: [number, number, number];
  categoryCenter: [number, number, number];
}

export interface ConstellationLayout {
  nodes: PositionedSkillNode[];
  edges: Float32Array;
  edgeCategoryIds: string[];
}

/**
 * Generates deterministic clustered 3D coordinates for all 8 skill categories
 * and their 33 skill nodes on a balanced Fibonacci sphere.
 */
export function buildSkillsConstellation(): ConstellationLayout {
  const skillsList = getSkillContextList();
  const categories = resumeData.skills;
  const groupCount = categories.length;
  const sphereRadius = 3.15;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  const categoryCenters = new Map<string, THREE.Vector3>();
  categories.forEach((group, idx) => {
    const y = 1 - (idx / (groupCount - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * idx;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    categoryCenters.set(
      group.id,
      new THREE.Vector3(x * sphereRadius, y * (sphereRadius * 0.78), z * sphereRadius)
    );
  });

  const nodes: PositionedSkillNode[] = [];
  const groupedNodes = new Map<string, THREE.Vector3[]>();

  categories.forEach((group) => {
    const center = categoryCenters.get(group.id) ?? new THREE.Vector3();
    const count = group.skills.length;
    const clusterPositions: THREE.Vector3[] = [];

    group.skills.forEach((skillName, localIdx) => {
      const skillInfo = skillsList.find(
        (item) => item.categoryId === group.id && item.name === skillName
      );
      if (!skillInfo) return;

      const angle = (localIdx / Math.max(count, 1)) * Math.PI * 2;
      const spread = 0.72 + (localIdx % 2) * 0.24;
      const elevation = ((localIdx % 3) - 1) * 0.42;

      const offset = new THREE.Vector3(
        Math.cos(angle) * spread,
        elevation,
        Math.sin(angle) * spread
      );

      const pos = center.clone().add(offset);
      clusterPositions.push(pos);

      nodes.push({
        skill: skillInfo,
        position: [pos.x, pos.y, pos.z],
        categoryCenter: [center.x, center.y, center.z],
      });
    });

    groupedNodes.set(group.id, clusterPositions);
  });

  const edgeVertices: number[] = [];
  const edgeCategoryIds: string[] = [];

  groupedNodes.forEach((positions, categoryId) => {
    for (let i = 0; i < positions.length; i++) {
      const a = positions[i];
      const b = positions[(i + 1) % positions.length];
      if (positions.length > 1) {
        edgeVertices.push(a.x, a.y, a.z, b.x, b.y, b.z);
        edgeCategoryIds.push(categoryId);
      }
      if (positions.length > 3 && i + 2 < positions.length) {
        const c = positions[i + 2];
        edgeVertices.push(a.x, a.y, a.z, c.x, c.y, c.z);
        edgeCategoryIds.push(categoryId);
      }
    }
  });

  return {
    nodes,
    edges: new Float32Array(edgeVertices),
    edgeCategoryIds,
  };
}
