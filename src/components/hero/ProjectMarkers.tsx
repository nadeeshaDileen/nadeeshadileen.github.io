"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { ArchitectureTag, FeaturedProject } from "@/lib/content";

interface ProjectMarkersProps {
  projects: FeaturedProject[];
  activeTag: ArchitectureTag | "All";
  hoveredSlug: string | null;
  onHoverSlug: (slug: string | null) => void;
  onSelectProject: (slug: string) => void;
  reducedMotion: boolean;
}

export function ProjectMarkers({
  projects,
  activeTag,
  hoveredSlug,
  onHoverSlug,
  onSelectProject,
  reducedMotion,
}: ProjectMarkersProps) {
  const coreRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);

  const geometries = useMemo(() => {
    const core = new THREE.OctahedronGeometry(0.18, 1);
    const ring = new THREE.RingGeometry(0.26, 0.33, 24);
    const stem = new THREE.CylinderGeometry(0.015, 0.015, 1.1, 8);
    return { core, ring, stem };
  }, []);

  useEffect(() => {
    return () => {
      geometries.core.dispose();
      geometries.ring.dispose();
      geometries.stem.dispose();
    };
  }, [geometries]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    projects.forEach((project, idx) => {
      const core = coreRefs.current[idx];
      const ring = ringRefs.current[idx];
      const matches =
        activeTag === "All" || project.architectureTags.includes(activeTag);
      const isHovered = hoveredSlug === project.slug;

      if (core) {
        core.position.y = Math.sin(t * 1.4 + idx * 1.3) * 0.08;
        core.rotation.y = t * 0.6 + idx;
        const targetScale = isHovered ? 1.4 : matches ? 1.05 : 0.65;
        core.scale.setScalar(
          THREE.MathUtils.lerp(core.scale.x, targetScale, 0.12)
        );
      }

      if (ring) {
        const pulse = 1 + Math.sin(t * 2 + idx) * 0.08;
        ring.scale.setScalar(matches ? pulse : 0.7);
      }
    });
  });

  return (
    <group>
      {projects.map((project, idx) => {
        const matches =
          activeTag === "All" || project.architectureTags.includes(activeTag);
        const isHovered = hoveredSlug === project.slug;

        return (
          <group key={project.slug} position={project.mapPosition}>
            {/* Subtle vertical anchor stem down toward the landscape */}
            <mesh
              geometry={geometries.stem}
              position={[0, -0.65, 0]}
            >
              <meshBasicMaterial
                color={matches ? "#4ade80" : "#64748b"}
                transparent
                opacity={matches ? 0.45 : 0.15}
              />
            </mesh>

            {/* Glowing marker crystal */}
            <mesh
              ref={(el) => {
                coreRefs.current[idx] = el;
              }}
              geometry={geometries.core}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onHoverSlug(project.slug);
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
                onHoverSlug(null);
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectProject(project.slug);
              }}
            >
              <meshStandardMaterial
                color={matches ? "#22c55e" : "#94a3b8"}
                emissive={matches ? "#22c55e" : "#475569"}
                emissiveIntensity={isHovered ? 2.4 : matches ? 1.45 : 0.25}
                roughness={0.25}
                metalness={0.1}
                transparent
                opacity={matches ? 1 : 0.45}
              />
            </mesh>

            {/* Horizontal halo ring */}
            <mesh
              ref={(el) => {
                ringRefs.current[idx] = el;
              }}
              geometry={geometries.ring}
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -0.22, 0]}
            >
              <meshBasicMaterial
                color={matches ? "#86efac" : "#94a3b8"}
                transparent
                opacity={matches ? 0.6 : 0.15}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Hover / active tag label */}
            {(isHovered || (activeTag !== "All" && matches)) && (
              <Html
                position={[0, 0.48, 0]}
                center
                distanceFactor={12}
                zIndexRange={[10, 0]}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  className="pointer-events-auto whitespace-nowrap rounded-lg border border-emerald-500/40 bg-slate-950/90 px-2.5 py-1.5 text-left text-xs text-white shadow-lg backdrop-blur-sm transition hover:border-emerald-400"
                >
                  <span className="block font-semibold text-emerald-300">
                    {project.title}
                  </span>
                  <span className="block text-[10px] text-slate-300">
                    {project.architectureTags.join(" · ")} →
                  </span>
                </button>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}
