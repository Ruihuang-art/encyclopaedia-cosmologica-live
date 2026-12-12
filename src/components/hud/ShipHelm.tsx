import { BY_ID } from "@/lib/civilizations";
import { sampleShow } from "@/lib/show";
import { useShow } from "@/lib/show-store";
import { CineFrame } from "./CineFrame";

export function ShipHelm() {
  const t = useShow((s) => s.t);
  const pose = sampleShow(t);
  const civ = BY_ID[pose.id];
  if (!civ) return null;

  // Always show the foot mid bay (HoloWell + HELM readout). The cine-dock floats
  // over that bay when open; recording may hide the dock without flipping hud —
  // never leave a blank hole between SPECTRUM and SYSTEMS.
  return <CineFrame civ={civ} t={t} open />;
}
