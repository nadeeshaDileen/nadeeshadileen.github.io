"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { ArchitectureTag, FeaturedProject } from "@/lib/content";
import { WindowPortrait } from "./WindowPortrait";
import { ProjectMarkers } from "./ProjectMarkers";

interface AnuradhapuraSceneProps {
  hasPhoto: boolean;
  hasPhotoCutout: boolean;
  projects: FeaturedProject[];
  activeTag: ArchitectureTag | "All";
  hoveredSlug: string | null;
  onHoverSlug: (slug: string | null) => void;
  onSelectProject: (slug: string) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

/**
 * Generates a LatheGeometry profile for a Sri Lankan dagoba (stupa):
 * stepped terrace (pesawalalu), bell/dome (anda), harmika box-collar,
 * conical spire (kot kerella), and top pinnacle (kotha).
 */
function createDagobaGeometry(scale = 1): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(1.42 * scale, 0),
    new THREE.Vector2(1.42 * scale, 0.14 * scale),
    new THREE.Vector2(1.28 * scale, 0.16 * scale),
    new THREE.Vector2(1.28 * scale, 0.28 * scale),
    new THREE.Vector2(1.14 * scale, 0.3 * scale),
    new THREE.Vector2(1.14 * scale, 0.42 * scale),
  ];

  // Smooth bell / anda dome (bubble/paddy-heap inspired silhouette)
  const domeSteps = 12;
  for (let i = 0; i <= domeSteps; i++) {
    const theta = (i / domeSteps) * (Math.PI * 0.5);
    const r = Math.cos(theta) * 1.05 * scale;
    const y = 0.42 * scale + Math.sin(theta) * 1.15 * scale;
    pts.push(new THREE.Vector2(Math.max(0.24 * scale, r), y));
  }

  // Harmika collar + conical spire (kot kerella) + finial
  pts.push(
    new THREE.Vector2(0.27 * scale, 1.57 * scale),
    new THREE.Vector2(0.27 * scale, 1.74 * scale),
    new THREE.Vector2(0.16 * scale, 1.76 * scale),
    new THREE.Vector2(0.11 * scale, 2.02 * scale),
    new THREE.Vector2(0.05 * scale, 2.38 * scale),
    new THREE.Vector2(0.018 * scale, 2.58 * scale),
    new THREE.Vector2(0, 2.66 * scale)
  );

  return new THREE.LatheGeometry(pts, 28);
}

// Deterministic pseudo-random helper so tree placement stays identical across renders
function seeded(index: number): number {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function AnuradhapuraScene({
  hasPhoto,
  hasPhotoCutout,
  projects,
  activeTag,
  hoveredSlug,
  onHoverSlug,
  onSelectProject,
  scrollProgressRef,
  pointerRef,
  reducedMotion,
}: AnuradhapuraSceneProps) {
  const { camera } = useThree();
  const introProgressRef = useRef(reducedMotion ? 1 : 0);

  const bgColorRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const sunDiscRef = useRef<THREE.Mesh>(null);
  const trunkInstRef = useRef<THREE.InstancedMesh>(null);
  const crownInstRef = useRef<THREE.InstancedMesh>(null);

  const treeCount = 190;

  const geometries = useMemo(() => {
    const dagobaMain = createDagobaGeometry(1.35); // Ruwanwelisaya-inspired
    const dagobaTall = createDagobaGeometry(1.1); // Jetavanaramaya-inspired
    const dagobaMid = createDagobaGeometry(0.88); // Abhayagiri-inspired

    const ground = new THREE.PlaneGeometry(80, 60, 24, 18);
    // Gentle low-poly terrain undulation outside the reservoir
    const pos = ground.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const gx = pos.getX(i);
      const gy = pos.getY(i); // maps to -z after rotation
      const dist = Math.hypot(gx, gy);
      const hill =
        gy > 10
          ? Math.sin(gx * 0.18) * 1.1 + Math.cos(gx * 0.08) * 1.4 + (gy - 10) * 0.14
          : Math.sin(gx * 0.25) * 0.12 + (dist > 14 ? 0.15 : 0);
      pos.setZ(i, hill);
    }
    ground.computeVertexNormals();

    const wewa = new THREE.CircleGeometry(7.2, 40);
    const trunk = new THREE.CylinderGeometry(0.05, 0.08, 0.42, 6);
    const crown = new THREE.IcosahedronGeometry(0.32, 0);
    const sun = new THREE.SphereGeometry(1.6, 20, 20);

    // Distant low hills silhouettes
    const hillRidge = new THREE.ConeGeometry(7.5, 4.4, 7);

    return {
      dagobaMain,
      dagobaTall,
      dagobaMid,
      ground,
      wewa,
      trunk,
      crown,
      sun,
      hillRidge,
    };
  }, []);

  const materials = useMemo(() => {
    const dagoba = new THREE.MeshStandardMaterial({
      color: "#f5f4ef",
      roughness: 0.82,
      metalness: 0.02,
    });
    const terrace = new THREE.MeshStandardMaterial({
      color: "#dcd7cc",
      roughness: 0.9,
    });
    const ground = new THREE.MeshStandardMaterial({
      color: "#3f6246",
      roughness: 0.95,
      flatShading: true,
    });
    const wewa = new THREE.MeshStandardMaterial({
      color: "#4d8a96",
      roughness: 0.12,
      metalness: 0.55,
    });
    const bund = new THREE.MeshStandardMaterial({
      color: "#7c7260",
      roughness: 0.9,
    });
    const trunk = new THREE.MeshStandardMaterial({
      color: "#5b4636",
      roughness: 0.9,
    });
    const crown = new THREE.MeshStandardMaterial({
      color: "#2d6a4f",
      roughness: 0.85,
      flatShading: true,
    });
    const boLeaf = new THREE.MeshStandardMaterial({
      color: "#3d8b58",
      roughness: 0.8,
      flatShading: true,
    });
    const hill = new THREE.MeshStandardMaterial({
      color: "#567d70",
      roughness: 0.95,
      flatShading: true,
    });
    const sun = new THREE.MeshBasicMaterial({
      color: "#fde68a",
    });

    return {
      dagoba,
      terrace,
      ground,
      wewa,
      bund,
      trunk,
      crown,
      boLeaf,
      hill,
      sun,
    };
  }, []);

  // Populate instanced trees across Anuradhapura plain (avoiding wewa and dagobas)
  useEffect(() => {
    if (!trunkInstRef.current || !crownInstRef.current) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let placed = 0;

    for (let i = 0; i < 420 && placed < treeCount; i++) {
      const x = (seeded(i * 3 + 1) - 0.5) * 40;
      const z = -1.5 - seeded(i * 3 + 2) * 26;

      // Skip reservoir area (centered around x=3.2, z=-9.5)
      if (Math.hypot(x - 3.2, z + 9.5) < 6.4) continue;
      // Skip immediate dagoba bases
      if (Math.hypot(x + 5.2, z + 11.5) < 2.8) continue;
      if (Math.hypot(x - 1.2, z + 16.5) < 2.5) continue;
      if (Math.hypot(x + 10.5, z + 18) < 2.4) continue;
      // Skip Bo tree terrace
      if (Math.hypot(x + 1.4, z + 4.4) < 1.8) continue;

      const s = 0.75 + seeded(i * 5 + 3) * 0.95;
      dummy.position.set(x, -0.02 + 0.18 * s, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.y = seeded(i * 7) * Math.PI * 2;
      dummy.updateMatrix();
      trunkInstRef.current.setMatrixAt(placed, dummy.matrix);

      dummy.position.set(x, 0.28 * s + 0.16, z);
      dummy.scale.set(s * 1.15, s * 0.95, s * 1.15);
      dummy.updateMatrix();
      crownInstRef.current.setMatrixAt(placed, dummy.matrix);

      // Subtle natural green variation
      color.setHSL(0.37 + seeded(i) * 0.04, 0.42, 0.27 + seeded(i + 9) * 0.1);
      crownInstRef.current.setColorAt(placed, color);

      placed++;
    }

    trunkInstRef.current.count = placed;
    crownInstRef.current.count = placed;
    trunkInstRef.current.instanceMatrix.needsUpdate = true;
    crownInstRef.current.instanceMatrix.needsUpdate = true;
    if (crownInstRef.current.instanceColor) {
      crownInstRef.current.instanceColor.needsUpdate = true;
    }
  }, [treeCount]);

  // Cleanup GPU resources on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  const dawnSkyColor = useMemo(() => new THREE.Color("#f3d8c7"), []);
  const daySkyColor = useMemo(() => new THREE.Color("#d9ece3"), []);
  const dawnSunColor = useMemo(() => new THREE.Color("#ffbe7b"), []);
  const daySunColor = useMemo(() => new THREE.Color("#fff7e6"), []);
  const workingColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    // 1. ~2s intro ease-in on initial load
    if (!reducedMotion && introProgressRef.current < 1) {
      introProgressRef.current = Math.min(1, introProgressRef.current + delta * 0.52);
    }
    const introEase = 1 - Math.pow(1 - introProgressRef.current, 3);
    const scroll = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // 2. Gentle drift & pointer/tilt parallax
    const driftX = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.28) * 0.12;
    const driftY = reducedMotion ? 0 : Math.cos(state.clock.elapsedTime * 0.22) * 0.06;
    const px = reducedMotion ? 0 : pointerRef.current.x * 0.32;
    const py = reducedMotion ? 0 : pointerRef.current.y * 0.16;

    // 3. Scroll-driven camera journey:
    // Start slightly back in room -> ease to window -> pull back & rise over Anuradhapura
    const startZ = THREE.MathUtils.lerp(5.2, 4.1, introEase);
    const camZ = THREE.MathUtils.lerp(startZ, 1.4, scroll);
    const camY = THREE.MathUtils.lerp(1.32, 4.5, scroll) + driftY + py;
    const camX = THREE.MathUtils.lerp(0.0, -0.35, scroll) + driftX + px;

    camera.position.set(camX, camY, camZ);

    const lookY = THREE.MathUtils.lerp(1.1, 0.85, scroll);
    const lookZ = THREE.MathUtils.lerp(-8.0, -10.5, scroll);
    camera.lookAt(px * 0.35, lookY, lookZ);

    // 4. Dawn -> Day sky, fog, and sun transition on scroll
    workingColor.copy(dawnSkyColor).lerp(daySkyColor, scroll);
    if (bgColorRef.current) {
      bgColorRef.current.copy(workingColor);
    }
    if (fogRef.current) {
      fogRef.current.color.copy(workingColor);
    }

    if (sunLightRef.current) {
      sunLightRef.current.color.copy(dawnSunColor).lerp(daySunColor, scroll);
      sunLightRef.current.position.set(
        THREE.MathUtils.lerp(14, 10, scroll),
        THREE.MathUtils.lerp(4.2, 13.5, scroll),
        THREE.MathUtils.lerp(-22, -14, scroll)
      );
      sunLightRef.current.intensity = THREE.MathUtils.lerp(1.65, 2.05, scroll);
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.75, 1.05, scroll);
    }

    if (sunDiscRef.current) {
      sunDiscRef.current.position.set(
        THREE.MathUtils.lerp(15, 11, scroll),
        THREE.MathUtils.lerp(3.2, 10.5, scroll),
        -32
      );
    }
  });

  return (
    <>
      <color ref={bgColorRef} attach="background" args={["#f3d8c7"]} />
      <fog ref={fogRef} attach="fog" args={["#f3d8c7", 14, 44]} />

      {/* Minimal, calm lighting rig */}
      <hemisphereLight
        ref={hemiLightRef}
        args={["#fff3e0", "#2f4f3c", 0.8]}
      />
      <directionalLight
        ref={sunLightRef}
        position={[14, 4.5, -22]}
        intensity={1.7}
        color="#ffbe7b"
      />

      {/* Soft sunrise / morning sun disc */}
      <mesh
        ref={sunDiscRef}
        geometry={geometries.sun}
        material={materials.sun}
        position={[15, 3.2, -32]}
      />

      {/* Foreground modern building window & portrait */}
      <WindowPortrait
        hasPhoto={hasPhoto}
        hasPhotoCutout={hasPhotoCutout}
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {/* Ground plain */}
      <mesh
        geometry={geometries.ground}
        material={materials.ground}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.05, -18]}
      />

      {/* Ancient reservoir (Wewa) + stone bund */}
      <group position={[3.2, 0.01, -9.5]}>
        <mesh
          geometry={geometries.wewa}
          material={materials.wewa}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.25, 0.85, 1]}
        />
        <mesh material={materials.bund} position={[-1.5, 0.06, 5.8]} rotation={[0, 0.15, 0]}>
          <boxGeometry args={[12.5, 0.16, 0.55]} />
        </mesh>
      </group>

      {/* Three white dagobas (Ruwanwelisaya, Jetavanaramaya, Abhayagiri inspired) */}
      <group position={[-5.2, 0, -11.5]}>
        <mesh material={materials.terrace} position={[0, 0.1, 0]}>
          <boxGeometry args={[4.4, 0.2, 4.4]} />
        </mesh>
        <mesh geometry={geometries.dagobaMain} material={materials.dagoba} position={[0, 0.18, 0]} />
      </group>

      <group position={[1.2, 0, -16.5]}>
        <mesh material={materials.terrace} position={[0, 0.08, 0]}>
          <boxGeometry args={[3.6, 0.16, 3.6]} />
        </mesh>
        <mesh geometry={geometries.dagobaTall} material={materials.dagoba} position={[0, 0.14, 0]} />
      </group>

      <group position={[-10.5, 0, -18]}>
        <mesh material={materials.terrace} position={[0, 0.08, 0]}>
          <boxGeometry args={[3.1, 0.16, 3.1]} />
        </mesh>
        <mesh geometry={geometries.dagobaMid} material={materials.dagoba} position={[0, 0.14, 0]} />
      </group>

      {/* Sacred Bo tree on tiered stone terrace */}
      <group position={[-1.4, 0, -4.4]}>
        <mesh material={materials.terrace} position={[0, 0.14, 0]}>
          <boxGeometry args={[2.1, 0.28, 2.1]} />
        </mesh>
        <mesh material={materials.terrace} position={[0, 0.34, 0]}>
          <boxGeometry args={[1.4, 0.16, 1.4]} />
        </mesh>
        {/* Trunk & wide spreading boughs */}
        <mesh material={materials.trunk} position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.11, 0.17, 0.9, 7]} />
        </mesh>
        <mesh material={materials.boLeaf} position={[0, 1.38, 0]}>
          <icosahedronGeometry args={[0.68, 1]} />
        </mesh>
        <mesh material={materials.boLeaf} position={[-0.48, 1.24, 0.18]}>
          <icosahedronGeometry args={[0.45, 0]} />
        </mesh>
        <mesh material={materials.boLeaf} position={[0.48, 1.26, -0.14]}>
          <icosahedronGeometry args={[0.46, 0]} />
        </mesh>
      </group>

      {/* Instanced trees across the city */}
      <instancedMesh
        ref={trunkInstRef}
        args={[geometries.trunk, materials.trunk, treeCount]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={crownInstRef}
        args={[geometries.crown, materials.crown, treeCount]}
        frustumCulled={false}
      />

      {/* Distant low hills */}
      <group position={[0, -0.4, -30]}>
        <mesh geometry={geometries.hillRidge} material={materials.hill} position={[-18, 1.4, -2]} scale={[1.8, 1.1, 1.2]} />
        <mesh geometry={geometries.hillRidge} material={materials.hill} position={[-6, 1.2, -5]} scale={[2.1, 0.95, 1.2]} />
        <mesh geometry={geometries.hillRidge} material={materials.hill} position={[10, 1.5, -3]} scale={[1.9, 1.15, 1.2]} />
        <mesh geometry={geometries.hillRidge} material={materials.hill} position={[22, 1.3, -4]} scale={[1.6, 1.0, 1.2]} />
      </group>

      {/* Glowing interactive architecture map markers */}
      <ProjectMarkers
        projects={projects}
        activeTag={activeTag}
        hoveredSlug={hoveredSlug}
        onHoverSlug={onHoverSlug}
        onSelectProject={onSelectProject}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
