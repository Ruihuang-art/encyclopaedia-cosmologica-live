import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { catalogSlots } from "@/lib/catalog-slots";
import { mulberry32, qualityTier } from "@/lib/civilizations";
import { pointsGeometry, sparkMaterial } from "./geometry";
import { sceneFocus } from "@/lib/scene-focus";
import { useShow } from "@/lib/show-store";

export function CatalogSeeds() {
  const q = qualityTier();
  const n = q === "low" ? 1600 : 5000;
  const { geom, mat } = useMemo(() => {
    const slots = catalogSlots();
    const take = Math.min(n, slots.length);
    const positions = new Float32Array(take * 3);
    const colors = new Float32Array(take * 3);
    const sizes = new Float32Array(take);
    const rng = mulberry32(20260922);
    for (let i = 0; i < take; i++) {
      const p = slots[i]!;
      positions[i * 3] = p[0];
      positions[i * 3 + 1] = p[1];
      positions[i * 3 + 2] = p[2];
      const cool = rng() > 0.72;
      colors[i * 3] = cool ? 0.42 : 0.55;
      colors[i * 3 + 1] = cool ? 0.72 : 0.78;
      colors[i * 3 + 2] = cool ? 0.88 : 0.7;
      sizes[i] = 0.22 + rng() * 0.28;
    }
    return {
      geom: pointsGeometry(positions, colors, sizes),
      mat: sparkMaterial(q === "low" ? 0.34 : 0.42),
    };
  }, [n, q]);

  useEffect(
    () => () => {
      geom.dispose();
      mat.dispose();
    },
    [geom, mat],
  );

  useFrame(() => {
    const u = mat.uniforms.uDim;
    const veil = useShow.getState().mode === "cinema" ? 0.2 : 1;
    if (u) u.value += (sceneFocus.dim * 0.55 * veil - u.value) * 0.08;
  });

  return <points geometry={geom} material={mat} frustumCulled={false} />;
}
