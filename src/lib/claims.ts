/** Client-side helpers: a stored claim (seed + slot) → everything shown, derived via civgen. */
import { deriveCiv, catalogSlots, slotCoords, type Civ } from "@/lib/civgen/v2";
import { toAlien, type Vec3 } from "@/lib/civilizations";
import type { ArchiveCard } from "@/lib/archive";
import type { Claim } from "@/lib/claims-api";

export type ClaimView = Claim & {
  civ: Civ;
  position: Vec3;
  coords: { l: string; b: string; dist: string };
};

export function viewClaim(c: Pick<Claim, "seed" | "slot"> & Partial<Claim>): ClaimView {
  const civ = deriveCiv(c.seed); // civgen v2 only (= 猪's flow); the API only returns gen_version 2
  const position = catalogSlots()[c.slot % catalogSlots().length]!;
  return {
    code: civ.code,
    genVersion: civ.version,
    renderVer: "pc29q", // unclaimed candidate → current build; a stored claim overrides via ...c
    nickname: "",
    createdAt: "",
    ...c,
    civ,
    position,
    coords: slotCoords(position),
  } as ClaimView;
}

/** Bridge to the map's existing flight/selection plumbing (nav-store ArchiveCard). */
export function claimCard(v: ClaimView): ArchiveCard {
  const { civ, coords, position } = v;
  return {
    code: civ.code,
    title: civ.code, // no auto civ name in any display (chunk 8)
    author: v.nickname,
    message: "",
    ktype: "II",
    x: position[0],
    y: position[1],
    z: position[2],
    gal_l: coords.l,
    gal_b: coords.b,
    dist: coords.dist,
    seed: civ.seed,
    blurb: "",
    world: civ.code,
    row_a_k: toAlien("FORM"),
    row_a_v: toAlien(civ.render.layout.toUpperCase()),
    row_b_k: toAlien("STAR"),
    row_b_v: toAlien(civ.render.starLook.toUpperCase()),
    row_c_k: toAlien("CODE"),
    row_c_v: civ.code,
    position,
  };
}

export function claimUrlPath(code: string): string {
  return `/?civ=${code}`;
}
