// Stage — the platform fighter arena.
//
// Built as a 3D Group with positional layout per the future 4-face stage
// architecture. For the look prototype, only one face exists ("Glasswheat
// Plain face A"). Production stages will have 4 faces in a parent Group
// that rotates around Y for the Fez-style transitions (campaign mode).

import { Outlines } from "@react-three/drei";
import { useMemo } from "react";
import { createToonGradient } from "./gradient";

const COLORS = {
  platform: "#2f5d3a", // sbm-moss
  grass: "#6faa4a", // sbm-leaf
  outline: "#0a0805",
  sky: "#7cb6c4", // sbm-sky
  sun: "#e97a1a", // sbm-solar
  cloudShadow: "#a8c77a", // sbm-fern
} as const;

export function Stage() {
  const gradient = useMemo(() => createToonGradient(3), []);

  return (
    <group>
      {/* Platform body */}
      <mesh position={[0, -0.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[5, 0.5, 1.6]} />
        <meshToonMaterial color={COLORS.platform} gradientMap={gradient} />
        <Outlines thickness={4} color={COLORS.outline} />
      </mesh>
      {/* Grass top strip (slight overhang) */}
      <mesh position={[0, 0.21, 0]} receiveShadow>
        <boxGeometry args={[5.04, 0.05, 1.64]} />
        <meshToonMaterial color={COLORS.grass} gradientMap={gradient} />
      </mesh>

      {/* Backdrop "sky" plane */}
      <mesh position={[0, 2.5, -3]}>
        <planeGeometry args={[20, 9]} />
        <meshBasicMaterial color={COLORS.sky} />
      </mesh>

      {/* Sun disc on backdrop */}
      <mesh position={[3.5, 4.0, -2.9]}>
        <circleGeometry args={[0.8, 32]} />
        <meshBasicMaterial color={COLORS.sun} />
      </mesh>
      <mesh position={[3.5, 4.0, -2.85]}>
        <circleGeometry args={[1.1, 32]} />
        <meshBasicMaterial color={"#ffd76b"} transparent opacity={0.35} />
      </mesh>

      {/* A few floating "island" hints in the background */}
      <mesh position={[-4, 3.8, -2.85]}>
        <boxGeometry args={[1.2, 0.5, 0.1]} />
        <meshToonMaterial color={COLORS.cloudShadow} gradientMap={gradient} />
        <Outlines thickness={3} color={COLORS.outline} />
      </mesh>
      <mesh position={[-3.6, 4.1, -2.85]}>
        <boxGeometry args={[0.5, 0.3, 0.1]} />
        <meshToonMaterial color={COLORS.platform} gradientMap={gradient} />
      </mesh>

      {/* A banner pole on the right (per art reference vibe) */}
      <mesh position={[2.4, 1.5, -0.5]} castShadow>
        <boxGeometry args={[0.06, 3.0, 0.06]} />
        <meshToonMaterial color={"#3d2818"} gradientMap={gradient} />
        <Outlines thickness={2.5} color={COLORS.outline} />
      </mesh>
      <mesh position={[2.65, 1.2, -0.5]} castShadow>
        <boxGeometry args={[0.5, 1.0, 0.04]} />
        <meshToonMaterial color={"#b85540"} gradientMap={gradient} />
        <Outlines thickness={3} color={COLORS.outline} />
      </mesh>
    </group>
  );
}
