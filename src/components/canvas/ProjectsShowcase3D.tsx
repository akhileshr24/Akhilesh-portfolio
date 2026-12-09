import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { resumeData, type ProjectItem } from "../../data/resume";
import {
  PROJECT_ACCENT_COLORS,
  PROJECT_MONOLITH_OFFSETS,
} from "../../data/sceneConfig";
import { scrollToSection } from "../../hooks/useScrollProgress";
import { usePortfolioStore } from "../../store/usePortfolioStore";
import { dampEuler, dampVector3 } from "../../utils/math";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let curY = y;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = word;
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

/**
 * Generates a high-DPI 1024x1320 monolith faceplate texture showing BOTH what the
 * project does (`project.summary`) and its key measured result + stack.
 */
function createMonolithTexture(
  project: ProjectItem,
  index: number,
  accentColor: string
): THREE.CanvasTexture {
  const width = 1024;
  const height = 1320;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, "#13161e");
  grad.addColorStop(1, "#0b0d12");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(207, 212, 220, 0.16)";
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 26, 26, width - 52, height - 52, 32);
  ctx.stroke();

  // Header metadata
  ctx.fillStyle = accentColor;
  ctx.fillRect(80, 92, 28, 4);

  ctx.fillStyle = "#adb4c0";
  ctx.font = "600 26px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`0${index + 1}`, 124, 104);

  ctx.textAlign = "right";
  ctx.fillStyle = "#7f8796";
  ctx.font = "500 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`${project.techStack.length} tools`, width - 80, 104);
  ctx.textAlign = "left";

  // Title & subtitle
  ctx.fillStyle = "#f3f4f6";
  ctx.font = "700 58px system-ui, -apple-system, sans-serif";
  const afterTitleY = wrapText(ctx, project.title, 80, 200, width - 160, 68);

  ctx.fillStyle = accentColor;
  ctx.font = "500 30px system-ui, -apple-system, sans-serif";
  const afterSubY = wrapText(
    ctx,
    project.subtitle,
    80,
    afterTitleY + 12,
    width - 160,
    40
  );

  // Plain-English explanation of WHAT the project does
  ctx.fillStyle = "#cfd4dc";
  ctx.font = "400 28px system-ui, -apple-system, sans-serif";
  const afterSummaryY = wrapText(
    ctx,
    project.summary,
    80,
    afterSubY + 30,
    width - 160,
    40
  );

  // Compact measured benchmark row beneath summary
  const headlineMetric =
    project.metrics.find((m) => m.id === "hit-rate-at-4") ?? project.metrics[0];

  if (headlineMetric) {
    const boxY = Math.max(afterSummaryY + 34, 650);
    ctx.fillStyle = "rgba(20, 23, 30, 0.95)";
    ctx.strokeStyle = "rgba(220, 160, 56, 0.32)";
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, 80, boxY, width - 160, 165, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentColor;
    ctx.fillRect(112, boxY + 32, 5, 100);

    ctx.fillStyle = accentColor;
    ctx.font = "700 52px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(headlineMetric.value, 144, boxY + 80);

    ctx.fillStyle = "#f3f4f6";
    ctx.font = "600 28px system-ui, -apple-system, sans-serif";
    ctx.fillText(headlineMetric.label, 144, boxY + 122);

    if (headlineMetric.context) {
      ctx.textAlign = "right";
      ctx.fillStyle = "#8f96a3";
      ctx.font = "400 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(headlineMetric.context, width - 112, boxY + 122);
      ctx.textAlign = "left";
    }
  }

  // Tech stack pills
  let pillX = 80;
  let pillY = 895;
  ctx.font = "500 25px ui-monospace, SFMono-Regular, Menlo, monospace";
  for (const tech of project.techStack.slice(0, 6)) {
    const textW = ctx.measureText(tech).width;
    const pillW = textW + 42;
    if (pillX + pillW > width - 80) {
      pillX = 80;
      pillY += 68;
    }
    ctx.fillStyle = "rgba(26, 30, 38, 0.96)";
    ctx.strokeStyle = "rgba(143, 150, 163, 0.28)";
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, pillX, pillY, pillW, 50, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e5e7eb";
    ctx.fillText(tech, pillX + 21, pillY + 33);
    pillX += pillW + 16;
  }

  // Footer
  ctx.strokeStyle = "rgba(143, 150, 163, 0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(80, height - 150);
  ctx.lineTo(width - 80, height - 150);
  ctx.stroke();

  ctx.fillStyle = "#f3f4f6";
  ctx.font = "600 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Open project notes", 80, height - 86);
  ctx.textAlign = "right";
  ctx.fillStyle = accentColor;
  ctx.fillText(">", width - 80, height - 86);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

interface MonolithProps {
  project: ProjectItem;
  index: number;
  position: [number, number, number];
  accentColor: string;
}

function ProjectMonolith({
  project,
  index,
  position,
  accentColor,
}: MonolithProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scaleTarget = useRef(new THREE.Vector3(1, 1, 1));
  const selectedProjectId = usePortfolioStore((s) => s.selectedProjectId);
  const hoveredProjectId = usePortfolioStore((s) => s.hoveredProjectId);
  const setSelectedProjectId = usePortfolioStore((s) => s.setSelectedProjectId);
  const setHoveredProjectId = usePortfolioStore((s) => s.setHoveredProjectId);

  const isSelected = selectedProjectId === project.id;
  const isHovered = hoveredProjectId === project.id;

  const faceplateTexture = useMemo(
    () => createMonolithTexture(project, index, accentColor),
    [project, index, accentColor]
  );

  useEffect(() => {
    return () => {
      faceplateTexture.dispose();
    };
  }, [faceplateTexture]);

  const handleSelect = () => {
    setSelectedProjectId(project.id);
    scrollToSection("projects");
  };

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.1);

    const targetScale = isSelected ? 1.07 : isHovered ? 1.04 : 1.0;
    scaleTarget.current.set(targetScale, targetScale, targetScale);
    dampVector3(groupRef.current.scale, scaleTarget.current, 6, dt);

    const targetRotY = isSelected
      ? 0.1
      : isHovered
      ? 0.06
      : position[0] < 0
      ? 0.14
      : -0.14;
    const targetRotX = isHovered ? -0.05 : 0;
    dampEuler(groupRef.current.rotation, targetRotX, targetRotY, 0, 5, dt);
  });

  const active = isSelected || isHovered;

  return (
    <group position={position}>
      <Float
        speed={isSelected ? 0.5 : 1.2}
        rotationIntensity={0.06}
        floatIntensity={isSelected ? 0.06 : 0.18}
      >
        <group
          ref={groupRef}
          onClick={(e) => {
            e.stopPropagation();
            handleSelect();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredProjectId(project.id);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHoveredProjectId(null);
            document.body.style.cursor = "auto";
          }}
        >
          {/* Sculpted floating obsidian monolith slab */}
          <RoundedBox args={[3.1, 4.0, 0.24]} radius={0.14} smoothness={4}>
            <meshPhysicalMaterial
              color="#12141a"
              roughness={0.26}
              metalness={0.72}
              clearcoat={0.8}
              clearcoatRoughness={0.16}
            />
          </RoundedBox>

          {/* Crisp faceplate with summary + metrics + stack */}
          <mesh position={[0, 0, 0.128]}>
            <planeGeometry args={[2.86, 3.7]} />
            <meshBasicMaterial map={faceplateTexture} toneMapped={false} />
          </mesh>

          {/* Top glowing accent spine */}
          <mesh position={[0, 1.9, 0.13]}>
            <boxGeometry args={[2.55, 0.045, 0.03]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={active ? 2.1 : 1.05}
              toneMapped={false}
            />
          </mesh>

          {/* Pedestal halo ring beneath monolith */}
          <mesh position={[0, -2.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.35, 0.014, 12, 64]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={active ? 1.8 : 0.65}
              toneMapped={false}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/**
 * First-version floating 3D monoliths showcasing what each project does
 * alongside its verified headline metric and tech stack.
 */
export function ProjectsShowcase3D() {
  return (
    <group>
      {resumeData.projects.map((project, idx) => {
        const position = PROJECT_MONOLITH_OFFSETS[idx] ?? [idx * 4 - 2, -22, 0];
        const accentColor = PROJECT_ACCENT_COLORS[project.id] ?? "#dca038";
        return (
          <ProjectMonolith
            key={project.id}
            project={project}
            index={idx}
            position={position}
            accentColor={accentColor}
          />
        );
      })}
    </group>
  );
}
