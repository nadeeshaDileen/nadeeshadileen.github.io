"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface WindowPortraitProps {
  hasPhoto: boolean;
  hasPhotoCutout: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function useOptionalTexture(url: string | null) {
  const [loaded, setLoaded] = useState<{ url: string; texture: THREE.Texture } | null>(null);

  useEffect(() => {
    if (!url) return;

    let cancelled = false;
    let loadedTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      url,
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        loadedTexture = tex;
        setLoaded({ url, texture: tex });
      },
      undefined,
      () => {
        if (!cancelled) setLoaded(null);
      }
    );

    return () => {
      cancelled = true;
      if (loadedTexture) {
        loadedTexture.dispose();
      }
    };
  }, [url]);

  return url && loaded?.url === url ? loaded.texture : null;
}

export function WindowPortrait({
  hasPhoto,
  hasPhotoCutout,
  pointerRef,
  scrollProgressRef,
  reducedMotion,
}: WindowPortraitProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cutoutRef = useRef<THREE.Mesh>(null);
  const shadowRef = useRef<THREE.Mesh>(null);

  const photoTex = useOptionalTexture(hasPhoto ? "/photo.jpg" : null);
  const cutoutTex = useOptionalTexture(hasPhotoCutout ? "/photo-cutout.png" : null);

  const frameGeometries = useMemo(() => {
    const sill = new THREE.BoxGeometry(5.8, 0.14, 0.55);
    const pillar = new THREE.BoxGeometry(0.14, 3.4, 0.22);
    const header = new THREE.BoxGeometry(5.8, 0.14, 0.22);
    const glass = new THREE.PlaneGeometry(5.4, 3.15);
    const photoPlane = new THREE.PlaneGeometry(2.8, 1.82);
    const cutoutPlane = new THREE.PlaneGeometry(2.8, 1.82);
    return { sill, pillar, header, glass, photoPlane, cutoutPlane };
  }, []);

  const frameMaterials = useMemo(() => {
    const wood = new THREE.MeshStandardMaterial({
      color: "#2b332d",
      roughness: 0.72,
      metalness: 0.08,
    });
    const mullion = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      roughness: 0.45,
      metalness: 0.25,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: "#e2f1e8",
      transparent: true,
      opacity: 0.11,
      roughness: 0.15,
      metalness: 0.05,
      depthWrite: false,
    });
    const shadow = new THREE.MeshBasicMaterial({
      color: "#09110c",
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    return { wood, mullion, glass, shadow };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(frameGeometries).forEach((g) => g.dispose());
      Object.values(frameMaterials).forEach((m) => m.dispose());
    };
  }, [frameGeometries, frameMaterials]);

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current;

    if (groupRef.current) {
      // As visitor scrolls, the window frame gently recedes downward/forward behind camera path
      const targetOpacityScale = THREE.MathUtils.clamp(1 - progress * 1.4, 0, 1);
      groupRef.current.visible = targetOpacityScale > 0.02;
    }

    if (cutoutRef.current && shadowRef.current && !reducedMotion) {
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const factor = Math.min(1, delta * 5);
      cutoutRef.current.position.x = THREE.MathUtils.lerp(
        cutoutRef.current.position.x,
        1.15 + px * 0.09,
        factor
      );
      cutoutRef.current.position.y = THREE.MathUtils.lerp(
        cutoutRef.current.position.y,
        0.52 + py * 0.05,
        factor
      );
      shadowRef.current.position.x = cutoutRef.current.position.x + 0.05;
      shadowRef.current.position.y = cutoutRef.current.position.y - 0.04;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.8, 1.8]}>
      {/* Window sill */}
      <mesh
        geometry={frameGeometries.sill}
        material={frameMaterials.wood}
        position={[0, -1.15, 0.12]}
      />
      {/* Top beam */}
      <mesh
        geometry={frameGeometries.header}
        material={frameMaterials.mullion}
        position={[0, 2.08, 0]}
      />
      {/* Left & right pillars */}
      <mesh
        geometry={frameGeometries.pillar}
        material={frameMaterials.mullion}
        position={[-2.75, 0.45, 0]}
      />
      <mesh
        geometry={frameGeometries.pillar}
        material={frameMaterials.mullion}
        position={[2.75, 0.45, 0]}
      />
      {/* Center subtle mullion */}
      <mesh
        geometry={frameGeometries.pillar}
        material={frameMaterials.mullion}
        position={[-0.3, 0.45, 0]}
        scale={[0.38, 1, 0.45]}
      />

      {/* Subtle architectural window glass */}
      <mesh
        geometry={frameGeometries.glass}
        material={frameMaterials.glass}
        position={[0, 0.46, -0.02]}
      />

      {/* Foreground photo inside glass-frame composition (when supplied) */}
      {photoTex && (
        <group position={[1.15, 0.48, 0.08]}>
          {/* Glass frame backing */}
          <mesh position={[0, 0, -0.03]}>
            <boxGeometry args={[2.92, 1.94, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.2} />
          </mesh>
          <mesh geometry={frameGeometries.photoPlane} position={[0, 0, 0]}>
            <meshBasicMaterial map={photoTex} toneMapped={false} />
          </mesh>
        </group>
      )}

      {/* Optional foreground cutout layer with soft drop shadow and depth parallax */}
      {cutoutTex && (
        <>
          <mesh
            ref={shadowRef}
            geometry={frameGeometries.cutoutPlane}
            material={frameMaterials.shadow}
            position={[1.2, 0.48, 0.16]}
            scale={[1.01, 1.01, 1]}
          />
          <mesh
            ref={cutoutRef}
            geometry={frameGeometries.cutoutPlane}
            position={[1.15, 0.52, 0.24]}
          >
            <meshBasicMaterial map={cutoutTex} transparent toneMapped={false} />
          </mesh>
        </>
      )}
    </group>
  );
}
