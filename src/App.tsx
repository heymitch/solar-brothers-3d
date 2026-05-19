// Solar Brothers — Cel-Shading Look Prototype
//
// Validates the visual direction before the full engine port.
//
// Stack:
//   - three.js r170
//   - @react-three/fiber 8.x — React renderer
//   - @react-three/drei 9.x — Outlines (inverted-hull technique)
//
// Architecture preview:
//   - Side-view orthographic camera (locked, no free camera in this game)
//   - MeshToonMaterial + 3-step gradient ramp = hard cel-shading boundaries
//   - drei <Outlines> on every body part = inverted-hull ink outline
//   - Directional key light + cool fill light = warm/cool palette tension
//
// When this looks right, we commit to the engine port (Workstream 4b).

import { Canvas } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import { CelFighter } from "./CelFighter";
import { Stage } from "./Stage";

export function App() {
  return (
    <>
      <div id="stage">
        <Canvas
          shadows
          gl={{ antialias: true, toneMapping: 0 /* NoToneMapping */ }}
          dpr={[1, 2]}
        >
          <color attach="background" args={["#7cb6c4"]} />

          {/* Locked side-view orthographic camera */}
          <OrthographicCamera
            makeDefault
            position={[0, 1.4, 6]}
            zoom={130}
            near={0.1}
            far={50}
          />

          {/* Key light — warm, casts shadows */}
          <directionalLight
            position={[3, 5, 3]}
            intensity={1.6}
            color="#fff3d0"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-2}
          />

          {/* Fill light — cool, bounces palette tension */}
          <directionalLight
            position={[-3, 2, -2]}
            intensity={0.45}
            color="#7cb6c4"
          />

          {/* Ambient — slight skybox tone */}
          <ambientLight intensity={0.3} color="#a0d2e8" />

          <Stage />
          <CelFighter />
        </Canvas>
      </div>

      <div className="hud">
        <div>
          <span className="label">Solar Brothers</span> · cel-shading prototype
        </div>
        <div className="muted">v0.2 · look validation</div>
      </div>

      <div className="hud-tr">
        meshToonMaterial · 3-step gradient
        <br />
        drei &lt;Outlines&gt; · inverted-hull
        <br />
        orthographic · side-view locked
      </div>
    </>
  );
}
