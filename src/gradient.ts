// 3-step ramp texture for cel-shading.
//
// MeshToonMaterial samples this texture along the dot(light, normal) axis to
// determine shading intensity. With THREE.NearestFilter, the boundaries are
// HARD (cel-shaded). With 3 steps (dark/mid/bright), we get the classic Hi-Fi
// Rush / Guilty Gear Xrd "2-band shading" look.
//
// Bump to 4-5 steps for softer, more painterly. Drop to 2 for cleaner anime.

import * as THREE from "three";

export function createToonGradient(steps: 2 | 3 | 4 = 3): THREE.DataTexture {
  // RGBA format — 4 components per pixel. RGBFormat is deprecated in r170+.
  const pixels: number[] = [];
  if (steps === 2) {
    pixels.push(80, 80, 80, 255, 255, 255, 255, 255);
  } else if (steps === 3) {
    pixels.push(60, 60, 60, 255, 170, 170, 170, 255, 255, 255, 255, 255);
  } else {
    pixels.push(
      50, 50, 50, 255,
      130, 130, 130, 255,
      200, 200, 200, 255,
      255, 255, 255, 255
    );
  }
  const data = new Uint8Array(pixels);
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RGBAFormat);
  // CRITICAL: NearestFilter on both = hard banding (cel-shading)
  // LinearFilter = smooth gradient (defeats the purpose)
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
