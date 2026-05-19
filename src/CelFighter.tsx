// CelFighter — Cael placeholder built from primitives + cel-shading.
//
// This is NOT the final rigged 3D model. This is the visual-look validator:
// "does a side-view 3D character + toon shading + inverted-hull outlines hit
// the Hi-Fi Rush / Guilty Gear Xrd vibe?"
//
// If yes: SBP pipeline produces real rigged models with the same materials.
// If no: iterate on the shader before committing to the full engine port.

import { Outlines } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createToonGradient } from "./gradient";

// Brand colors as THREE-friendly hex
const COLORS = {
  cape: "#b85540", // sbm-clay
  capeTrim: "#e97a1a", // sbm-solar
  body: "#3d2818", // dark leather
  bodyAccent: "#e8b547", // sbm-amber
  pants: "#2a1f15",
  skin: "#d9a06a",
  hair: "#e8dccb", // silver-ish (per Cael ref's silver hair)
  swordBlade: "#ffe7a3",
  swordGlow: "#ffd76b",
  swordEdge: "#e97a1a",
  outline: "#0a0805",
} as const;

const OUTLINE_THICKNESS = 4;
const OUTLINE_COLOR = COLORS.outline;

export function CelFighter() {
  const groupRef = useRef<THREE.Group>(null!);
  const swordRef = useRef<THREE.Group>(null!);

  // Cel-shading ramp — 3-step gives "shadow / midtone / highlight" hard bands
  const gradient = useMemo(() => createToonGradient(3), []);

  // Idle animation — gentle bob + sword sway
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.elapsedTime;
      groupRef.current.position.y = Math.sin(t * 2.2) * 0.015;
    }
    if (swordRef.current) {
      const t = clock.elapsedTime;
      swordRef.current.rotation.z = -Math.PI / 7 + Math.sin(t * 1.4) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Cape (drawn behind body, slightly back-Z and oversized) */}
      <mesh position={[0, 1.05, -0.18]} rotation={[0.18, 0, 0]} castShadow>
        <coneGeometry args={[0.45, 0.95, 4, 1, false, Math.PI / 4]} />
        <meshToonMaterial color={COLORS.cape} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Cape trim band */}
      <mesh position={[0, 1.48, -0.05]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.18, 0.025, 6, 16]} />
        <meshToonMaterial color={COLORS.capeTrim} gradientMap={gradient} />
      </mesh>

      {/* Torso — armored coat */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.27, 0.45, 8, 16]} />
        <meshToonMaterial color={COLORS.body} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Amber sash */}
      <mesh
        position={[-0.05, 1.18, 0.18]}
        rotation={[0, 0, -0.4]}
        castShadow
      >
        <boxGeometry args={[0.42, 0.08, 0.06]} />
        <meshToonMaterial color={COLORS.bodyAccent} gradientMap={gradient} />
        <Outlines thickness={2.5} color={OUTLINE_COLOR} />
      </mesh>

      {/* Belt */}
      <mesh position={[0, 0.83, 0]} castShadow>
        <torusGeometry args={[0.27, 0.04, 6, 16]} />
        <meshToonMaterial color={COLORS.bodyAccent} gradientMap={gradient} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.55, 0.04]} castShadow>
        <sphereGeometry args={[0.21, 18, 18]} />
        <meshToonMaterial color={COLORS.skin} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Hair (sphere on top of head, larger + offset back) */}
      <mesh position={[0, 1.62, -0.02]} castShadow>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshToonMaterial color={COLORS.hair} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Eyes (small dark dots) */}
      <mesh position={[0.08, 1.55, 0.21]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color={COLORS.outline} />
      </mesh>
      <mesh position={[-0.08, 1.55, 0.21]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color={COLORS.outline} />
      </mesh>

      {/* Right arm (sword arm) — held forward-down at rest */}
      <mesh
        position={[0.32, 1.05, 0.05]}
        rotation={[0, 0, -Math.PI / 8]}
        castShadow
      >
        <capsuleGeometry args={[0.07, 0.35, 8, 8]} />
        <meshToonMaterial color={COLORS.body} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Left arm (off-arm) */}
      <mesh
        position={[-0.32, 1.05, 0.05]}
        rotation={[0, 0, Math.PI / 9]}
        castShadow
      >
        <capsuleGeometry args={[0.07, 0.35, 8, 8]} />
        <meshToonMaterial color={COLORS.body} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Sword (held in right hand area) */}
      <group ref={swordRef} position={[0.42, 0.82, 0.1]}>
        {/* Guard */}
        <mesh castShadow>
          <boxGeometry args={[0.18, 0.06, 0.06]} />
          <meshToonMaterial color={COLORS.bodyAccent} gradientMap={gradient} />
          <Outlines thickness={2} color={OUTLINE_COLOR} />
        </mesh>
        {/* Blade */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.05, 0.85, 0.025]} />
          <meshToonMaterial
            color={COLORS.swordBlade}
            emissive={COLORS.swordGlow}
            emissiveIntensity={0.55}
            gradientMap={gradient}
          />
          <Outlines thickness={2.5} color={OUTLINE_COLOR} />
        </mesh>
        {/* Tip highlight */}
        <mesh position={[0, 0.9, 0]} castShadow>
          <coneGeometry args={[0.025, 0.08, 4]} />
          <meshToonMaterial
            color={COLORS.swordGlow}
            emissive={COLORS.swordGlow}
            emissiveIntensity={0.8}
            gradientMap={gradient}
          />
        </mesh>
        {/* Handle */}
        <mesh position={[0, -0.1, 0]} castShadow>
          <boxGeometry args={[0.04, 0.18, 0.04]} />
          <meshToonMaterial color={COLORS.pants} gradientMap={gradient} />
          <Outlines thickness={2} color={OUTLINE_COLOR} />
        </mesh>
      </group>

      {/* Legs */}
      <mesh position={[-0.1, 0.4, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.4, 8, 8]} />
        <meshToonMaterial color={COLORS.pants} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>
      <mesh position={[0.1, 0.4, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.4, 8, 8]} />
        <meshToonMaterial color={COLORS.pants} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>

      {/* Boots */}
      <mesh position={[-0.1, 0.12, 0.04]} castShadow>
        <boxGeometry args={[0.15, 0.12, 0.22]} />
        <meshToonMaterial color={COLORS.outline} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>
      <mesh position={[0.1, 0.12, 0.04]} castShadow>
        <boxGeometry args={[0.15, 0.12, 0.22]} />
        <meshToonMaterial color={COLORS.outline} gradientMap={gradient} />
        <Outlines thickness={OUTLINE_THICKNESS} color={OUTLINE_COLOR} />
      </mesh>
    </group>
  );
}
