import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { useShow } from "@/lib/show-store";

/**
 * v2 optics: bloom threshold raised so only true highlights (route head, cursor core, nodes)
 * bloom — the star field and grids never lift the background. MSAA on in both editions so
 * hairlines stay anti-aliased through the composer. CA offset is memoised (no per-render alloc).
 */
export function CinematicOptics() {
  const dpr = useThree((s) => s.gl.getPixelRatio());
  const cinema = useShow((s) => s.mode === "cinema");
  const ca = useMemo(
    () => new THREE.Vector2((cinema ? 0.0003 : 0.0006) * Math.min(dpr, 1.4), cinema ? 0.0002 : 0.0004),
    [cinema, dpr],
  );
  return (
    <EffectComposer enableNormalPass={false} multisampling={cinema ? 4 : dpr < 1.5 ? 4 : 2}>
      <Bloom
        luminanceThreshold={cinema ? 0.7 : 0.85}
        luminanceSmoothing={0.22}
        intensity={cinema ? 0.55 : 0.3}
        mipmapBlur
        levels={cinema ? 6 : 5}
      />
      <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={ca} radialModulation modulationOffset={0.6} />
      <Vignette offset={cinema ? 0.22 : 0.32} darkness={cinema ? 0.7 : 0.52} />
    </EffectComposer>
  );
}
