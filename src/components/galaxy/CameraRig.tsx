import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { arrivalOffset, BY_ID, OVERVIEW } from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { SHOW_ENTER_AT, sampleShow } from "@/lib/show";
import { useShow } from "@/lib/show-store";

const _p = new THREE.Vector3();
const _look = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _offset = new THREE.Vector3();

type OrbitLike = {
  enabled: boolean;
  target: THREE.Vector3;
  update: () => void;
  autoRotate: boolean;
};

type Flight = {
  p0: THREE.Vector3;
  p1: THREE.Vector3;
  p2: THREE.Vector3;
  t0: THREE.Vector3;
  t1: THREE.Vector3;
  duration: number;
  elapsed: number;
  /** fixed duration requested (studio ceremony) */
  fixed?: boolean;
  dest: string | "overview";
};

function arcMid(from: THREE.Vector3, to: THREE.Vector3) {
  const dist = from.distanceTo(to);
  const mid = from.clone().lerp(to, 0.5);
  _dir.copy(to).sub(from);
  if (_dir.lengthSq() < 0.0001) return mid;
  _dir.normalize();
  const up = Math.abs(_dir.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  _offset.crossVectors(_dir, up);
  if (_offset.lengthSq() < 0.0001) _offset.set(0, 1, 0);
  _offset.normalize().multiplyScalar(Math.min(32, Math.max(8, dist * 0.2)));
  mid.add(_offset);
  return mid;
}

/**
 * `locked` (studio create / ceremony): the camera only moves on flights.
 * `idleSpin` null = main site (slow spin only on the overview). A boolean hands the
 * spin to the caller: studio attract spins until the first visitor orbit, then holds.
 */
export function CameraRig({ locked = false, idleSpin = null }: { locked?: boolean; idleSpin?: boolean | null }) {
  const { camera, controls } = useThree();
  const request = useNav((s) => s.flightRequest);
  const ack = useNav((s) => s.ackFlight);
  const flight = useRef<Flight | null>(null);
  const tick = useRef(0);
  const lockedRef = useRef(locked);
  const idleSpinRef = useRef(idleSpin);
  lockedRef.current = locked;
  idleSpinRef.current = idleSpin;
  // dev-only: QA scripts park the camera at arbitrary close-up poses (window.__cam / __orbit)
  if (import.meta.env.DEV) Object.assign(window, { __cam: camera, __orbit: controls });

  useEffect(() => {
    if (!request) return;
    const orbit = controls as unknown as OrbitLike | undefined;
    const fromP = camera.position.clone();
    const fromT = orbit?.target.clone() ?? new THREE.Vector3();

    let toP: THREE.Vector3;
    let toT: THREE.Vector3;
    let dest: string | "overview";

    if (request.kind === "overview") {
      toP = new THREE.Vector3(...OVERVIEW.position);
      toT = new THREE.Vector3(...OVERVIEW.target);
      dest = "overview";
    } else if (request.kind === "archive") {
      toT = new THREE.Vector3(...request.position);
      const [x, y, z] = request.position;
      const r = Math.hypot(x, y, z) || 1;
      const k = (request.range ?? 14) / 14;
      toP = new THREE.Vector3(
        x + ((x / r) * 14 + 2.2) * k,
        y + 5.2 * k,
        z + ((z / r) * 14 + 2.8) * k,
      );
      dest = request.code;
    } else {
      const civ = BY_ID[request.id];
      if (!civ) {
        ack();
        return;
      }
      toT = new THREE.Vector3(...civ.position);
      toP = new THREE.Vector3(...arrivalOffset(civ));
      dest = civ.id;
    }

    const dist = fromP.distanceTo(toP);
    // studio ceremony: a fixed-length flight so the camera rests before the data locks on
    const fixed = request.kind === "archive" ? request.duration : undefined;
    flight.current = {
      p0: fromP,
      p1: arcMid(fromP, toP),
      p2: toP,
      t0: fromT,
      t1: toT,
      // already there (e.g. studio: back from the 3D view to the same stop) → arrive at once
      duration:
        fixed ??
        (dist < 0.05 && fromT.distanceTo(toT) < 0.05
          ? 0.2
          : Math.min(6.4, Math.max(2.4, dist * 0.032))),
      elapsed: 0,
      dest,
      fixed: fixed != null,
    };
    if (orbit) {
      orbit.enabled = false;
      orbit.autoRotate = false;
    }
    ack();
  }, [request, camera, controls, ack]);

  useFrame((_, delta) => {
    const orbit = controls as unknown as OrbitLike | undefined;
    if (useShow.getState().mode === "cinema") {
      const st = useShow.getState().t;
      const pose = sampleShow(st);
      // round 2 entry: a forward dolly through the title sigil into the held pose (0:27.7 → 0:30.6);
      // poses at every beat / anchor after it are untouched
      const pu = Math.min(1, Math.max(0, (st - (SHOW_ENTER_AT - 0.3)) / 2.9));
      const k = 1 + 1.6 * (1 - pu * pu * (3 - 2 * pu));
      camera.position.set(
        pose.look[0] + (pose.cam[0] - pose.look[0]) * k,
        pose.look[1] + (pose.cam[1] - pose.look[1]) * k,
        pose.look[2] + (pose.cam[2] - pose.look[2]) * k,
      );
      _look.set(pose.look[0], pose.look[1], pose.look[2]);
      camera.lookAt(_look);
      if (orbit) {
        orbit.enabled = false;
        orbit.autoRotate = false;
        orbit.target.copy(_look);
      }
      flight.current = null;
      return;
    }

    const f = flight.current;
    if (!f) {
      // studio only: keep OrbitControls aligned with locked / idleSpin between flights
      // (archive arrivals used to force autoRotate off; attract wants a slow idle yaw)
      if (orbit && idleSpinRef.current != null) {
        const on = !lockedRef.current;
        if (orbit.enabled !== on) orbit.enabled = on;
        const spin = on && idleSpinRef.current;
        if (orbit.autoRotate !== spin) orbit.autoRotate = spin;
      }
      return;
    }
    // a re-render must not hand the camera back while a flight still owns it
    if (orbit && (orbit.enabled || orbit.autoRotate)) {
      orbit.enabled = false;
      orbit.autoRotate = false;
    }
    // fixed-length (studio ceremony) flights keep their schedule on slow GPUs too
    const d = Math.min(delta, f.fixed ? 0.35 : 0.1);
    f.elapsed += d;
    const u = Math.min(1, f.elapsed / f.duration);
    const e = u * u * (3 - 2 * u);
    const mt = 1 - e;

    _p.set(
      mt * mt * f.p0.x + 2 * mt * e * f.p1.x + e * e * f.p2.x,
      mt * mt * f.p0.y + 2 * mt * e * f.p1.y + e * e * f.p2.y,
      mt * mt * f.p0.z + 2 * mt * e * f.p1.z + e * e * f.p2.z,
    );
    _look.set(
      f.t0.x + (f.t1.x - f.t0.x) * e,
      f.t0.y + (f.t1.y - f.t0.y) * e,
      f.t0.z + (f.t1.z - f.t0.z) * e,
    );
    camera.position.copy(_p);
    camera.lookAt(_look);
    if (orbit) orbit.target.copy(_look);

    tick.current += 1;
    if (tick.current % 2 === 0) {
      const remaining = (1 - u) * f.p0.distanceTo(f.p2);
      useNav.getState().setTelemetry({
        destId: f.dest,
        progress: u,
        remaining,
        speed: 12 + (1 - Math.abs(u - 0.5) * 2) * 38,
        cam: { x: _p.x, y: _p.y, z: _p.z },
      });
    }

    if (u >= 1) {
      flight.current = null;
      if (orbit) {
        const on = !lockedRef.current;
        orbit.enabled = on;
        orbit.autoRotate =
          idleSpinRef.current == null ? on && f.dest === "overview" : on && idleSpinRef.current;
        orbit.update();
      }
      if (f.dest === "overview") useNav.getState().arriveOverview();
      else useNav.getState().arrive(f.dest);
    }
  });

  return null;
}
