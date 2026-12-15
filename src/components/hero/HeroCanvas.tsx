"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import type { ArchitectureTag, FeaturedProject } from "@/lib/content";
import { AnuradhapuraScene } from "./AnuradhapuraScene";

interface HeroCanvasProps {
  hasPhoto: boolean;
  hasPhotoCutout: boolean;
  projects: FeaturedProject[];
  activeTag: ArchitectureTag | "All";
  hoveredSlug: string | null;
  onHoverSlug: (slug: string | null) => void;
  onSelectProject: (slug: string) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isInView: boolean;
  isTabVisible: boolean;
  onWebGLError: () => void;
}

function DemandInvalidator({
  activeTag,
  hoveredSlug,
  scrollProgressRef,
}: {
  activeTag: ArchitectureTag | "All";
  hoveredSlug: string | null;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [activeTag, hoveredSlug, invalidate]);

  useEffect(() => {
    const onScroll = () => invalidate();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Ensure initial frame paints cleanly
    invalidate();
    return () => window.removeEventListener("scroll", onScroll);
  }, [invalidate, scrollProgressRef]);

  return null;
}

export default function HeroCanvas({
  hasPhoto,
  hasPhotoCutout,
  projects,
  activeTag,
  hoveredSlug,
  onHoverSlug,
  onSelectProject,
  scrollProgressRef,
  reducedMotion,
  isInView,
  isTabVisible,
  onWebGLError,
}: HeroCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Gentle pointer and device-tilt parallax
  useEffect(() => {
    if (reducedMotion) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      pointerRef.current.x = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp((e.beta - 45) / 35, -1, 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, [reducedMotion]);

  const shouldAnimate = isInView && isTabVisible && !reducedMotion;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.32, 5.2], fov: 44, near: 0.1, far: 90 }}
      frameloop={shouldAnimate ? "always" : "demand"}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onWebGLError();
        });
      }}
      onError={() => onWebGLError()}
      className="h-full w-full"
    >
      <DemandInvalidator
        activeTag={activeTag}
        hoveredSlug={hoveredSlug}
        scrollProgressRef={scrollProgressRef}
      />

      <AnuradhapuraScene
        hasPhoto={hasPhoto}
        hasPhotoCutout={hasPhotoCutout}
        projects={projects}
        activeTag={activeTag}
        hoveredSlug={hoveredSlug}
        onHoverSlug={onHoverSlug}
        onSelectProject={onSelectProject}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />

      {/* Subtle bloom on desktop only; disabled on mobile and reduced-motion */}
      {!isMobile && !reducedMotion && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.92}
            luminanceSmoothing={0.25}
            intensity={0.38}
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
