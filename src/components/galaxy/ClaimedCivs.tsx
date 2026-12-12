import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Hairlines, dotSprite, type HairlinesHandle } from "./Hairlines";
import { HudLabel } from "./HudLabel";
import { glyphCircleSeg, glyphCoreTex } from "./SphereGlyphs";
import { catalogSlots } from "@/lib/catalog-slots";
import { listClaims, type ClaimListItem } from "@/lib/claims-api";
import { useNav, type FreshClaim } from "@/lib/nav-store";
import { useShow } from "@/lib/show-store";
import { easeOut3 } from "@/lib/choreo";

const FADE: [number, number] = [120, 400];
/** Marker size (the 10 fixed civs are ~0.4–1.7 map units). */
const R_DIAMOND = 0.34;
const R_RETICLE = 0.62;
/** Camera distance beyond which the lit marker stops shrinking on screen (created flight ≈ 15, carousel ≈ 38). */
const MARKER_REF_DIST = 22;

type Seg = { pos: number[]; ord: number[] };

/**
 * ONE uniform discovered-civ marker (the NodeIcon language: diamond + gapped
 * reticle), built in 3D so it batches without billboards: a hairline octahedron
 * reads as a diamond from any angle, the reticle lies in the galactic plane.
 * It never depends on the civ's generated form.
 */
function markerGeo(): { diamond: Seg; reticle: Seg } {
  const r = R_DIAMOND;
  const V: [number, number, number][] = [
    [0, r * 1.25, 0],
    [0, -r * 1.25, 0],
    [r, 0, 0],
    [0, 0, r],
    [-r, 0, 0],
    [0, 0, -r],
  ];
  const E: [number, number][] = [
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 2],
    [1, 2],
    [1, 3],
    [1, 4],
    [1, 5],
  ];
  const diamond: Seg = { pos: [], ord: [] };
  E.forEach(([a, b], i) => {
    diamond.pos.push(...V[a]!, ...V[b]!);
    diamond.ord.push((i + 1) / E.length);
  });
  const reticle: Seg = { pos: [], ord: [] };
  const n = 48;
  for (let i = 0; i < n; i++) {
    if (i % 12 === 11) continue; // four gaps, like NodeIcon's reticle
    const a0 = (i / n) * Math.PI * 2 + Math.PI / 4;
    const a1 = ((i + 1) / n) * Math.PI * 2 + Math.PI / 4;
    reticle.pos.push(
      Math.cos(a0) * R_RETICLE,
      0,
      Math.sin(a0) * R_RETICLE,
      Math.cos(a1) * R_RETICLE,
      0,
      Math.sin(a1) * R_RETICLE,
    );
    reticle.ord.push(i / n);
  }
  return { diamond, reticle };
}

let MARKER: ReturnType<typeof markerGeo> | null = null;
const marker = () => (MARKER ??= markerGeo());

type Batch = { diamond: Float32Array; reticle: Float32Array; cores: Float32Array };

function place(src: number[], at: readonly number[], out: number[]) {
  for (let i = 0; i < src.length; i += 3)
    out.push(src[i]! + at[0]!, src[i + 1]! + at[1]!, src[i + 2]! + at[2]!);
}

function buildBatch(list: { slot: number }[]): Batch {
  const slots = catalogSlots();
  const m = marker();
  const diamond: number[] = [];
  const reticle: number[] = [];
  const cores: number[] = [];
  for (const c of list) {
    const p = slots[c.slot % slots.length]!;
    place(m.diamond.pos, p, diamond);
    place(m.reticle.pos, p, reticle);
    cores.push(p[0], p[1], p[2]);
  }
  return {
    diamond: new Float32Array(diamond),
    reticle: new Float32Array(reticle),
    cores: new Float32Array(cores),
  };
}

/**
 * Every discovered civ on the shared galaxy map, all with the same hairline
 * marker, batched (2 Hairlines + 1 Points for all of them). A discovery written
 * this session (`freshClaim`) is drawn separately with a light-up entrance: scan
 * ring sweeps out, the marker draws in (diamond → reticle), the core flashes and
 * the name decodes. `highlight` (studio carousel) re-runs that light-up on the
 * civ currently shown in the panel.
 */
export function ClaimedCivs() {
  const [list, setList] = useState<ClaimListItem[]>([]);
  const rev = useNav((s) => s.claimsRev);
  const freshClaim = useNav((s) => s.freshClaim);
  const highlight = useNav((s) => s.highlight);
  const arrivedAt = useNav((s) => (s.phase === "arrived" ? s.selectedId : null));
  // carousel highlight (once the camera has arrived) takes over from a session's fresh discovery
  const fresh = highlight && arrivedAt === highlight.code ? highlight : freshClaim;
  const cinema = useShow((s) => s.mode === "cinema");

  useEffect(() => {
    let live = true;
    listClaims()
      .then((l) => live && setList(l))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [rev]);

  const batch = useMemo(
    () => buildBatch(list.filter((c) => c.code !== fresh?.code)),
    [list, fresh?.code],
  );
  const coreGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(batch.cores, 3));
    return g;
  }, [batch]);
  useEffect(() => () => coreGeom.dispose(), [coreGeom]);

  if (cinema) return null;
  return (
    <group>
      {batch.diamond.length ? (
        <Hairlines
          positions={batch.diamond}
          color="#a0d2e6"
          opacity={0.62}
          width={0.75}
          draw={1}
          fade={FADE}
          renderOrder={3}
        />
      ) : null}
      {batch.reticle.length ? (
        <Hairlines
          positions={batch.reticle}
          color="#d3e0e7"
          opacity={0.36}
          width={0.55}
          draw={1}
          fade={FADE}
          renderOrder={3}
        />
      ) : null}
      {batch.cores.length ? (
        <points geometry={coreGeom} frustumCulled={false} renderOrder={5}>
          <pointsMaterial
            map={dotSprite()}
            alphaTest={0.01}
            color="#f4fbff"
            size={0.36}
            sizeAttenuation
            transparent
            opacity={0.9}
            depthWrite={false}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ) : null}
      {fresh ? <FreshClaimMarker key={`${fresh.code}@${fresh.at}`} fresh={fresh} /> : null}
    </group>
  );
}

function FreshClaimMarker({ fresh }: { fresh: FreshClaim }) {
  const pos = catalogSlots()[fresh.slot % catalogSlots().length]!;
  const m = marker();
  const s = 1.3;
  const scan = useMemo(() => glyphCircleSeg(1, 96), []);
  const hl = useRef<(HairlinesHandle | null)[]>([]);
  const scanG = useRef<THREE.Group>(null);
  const scanH = useRef<HairlinesHandle>(null);
  const core = useRef<THREE.Sprite>(null);
  const spin = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const t0 = useRef(-1);
  const at = useMemo(() => new THREE.Vector3(...pos), [pos]);
  useFrame(({ clock, camera }, dt) => {
    // constant on-screen size: the carousel views from ~2.5× farther than the created-flight
    // framing the marker was sized for (else it is a dot drowned in its own glow)
    if (root.current)
      root.current.scale.setScalar(Math.max(1, camera.position.distanceTo(at) / MARKER_REF_DIST));
    if (t0.current < 0) t0.current = clock.elapsedTime;
    const t = clock.elapsedTime - t0.current;
    // per-structure entrance: diamond → reticle
    [0.35, 0.9].forEach((d, i) => hl.current[i]?.setDraw(easeOut3((t - d) / 1.3) * 1.15));
    const u = Math.min(1, t / 2.2);
    if (scanG.current)
      scanG.current.scale.setScalar(Math.max(0.001, R_RETICLE * s * (0.4 + 3.6 * easeOut3(u))));
    const mat = scanH.current?.material;
    if (mat) mat.uniforms.uOpacity!.value = 0.8 * (1 - u);
    if (core.current) {
      const flash = t < 0.35 ? t / 0.35 : Math.max(0.55, 1.6 - (t - 0.35) * 0.9);
      core.current.scale.setScalar(0.16 * s * flash + 0.001);
    }
    if (spin.current) spin.current.rotation.y += dt * 0.15;
  });
  return (
    <group position={pos}>
      <group ref={root}>
        <group ref={scanG}>
          <Hairlines
            ref={scanH}
            positions={scan.pos}
            order={scan.ord}
            color="#e2a463"
            edgeColor="#ffe7c2"
            opacity={0.8}
            width={0.9}
            glow={0.4}
            draw={1}
            fade={FADE}
            renderOrder={4}
          />
        </group>
        <group ref={spin} scale={s}>
          <Hairlines
            ref={(h) => void (hl.current[0] = h)}
            positions={m.diamond.pos}
            order={m.diamond.ord}
            color="#ecf2f5"
            edgeColor="#ffffff"
            opacity={0.95}
            width={0.9}
            glow={0.25}
            draw={0}
            fade={FADE}
            renderOrder={4}
          />
          <Hairlines
            ref={(h) => void (hl.current[1] = h)}
            positions={m.reticle.pos}
            order={m.reticle.ord}
            color="#e2a463"
            edgeColor="#ffe7c2"
            opacity={0.7}
            width={0.7}
            glow={0.2}
            draw={0}
            fade={FADE}
            renderOrder={4}
          />
        </group>
        <sprite ref={core} renderOrder={5}>
          <spriteMaterial
            map={glyphCoreTex()}
            color="#fff0da"
            transparent
            opacity={0.55}
            depthWrite={false}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
        <HudLabel
          text={fresh.name}
          position={[0, -R_DIAMOND * 1.25 * s - 0.75, 0]}
          drive={() => [1, 1]}
        />
      </group>
    </group>
  );
}
