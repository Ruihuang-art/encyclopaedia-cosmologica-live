import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BY_ID, CIVILIZATIONS, typeScale } from "@/lib/civilizations";
import { useGesture } from "@/lib/gesture-store";
import { useNav } from "@/lib/nav-store";

const _offset = new THREE.Vector3();
const _sph = new THREE.Spherical();
const _ndc = new THREE.Vector2();
const _origin = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _civ = new THREE.Vector3();

type OrbitLike = {
  target: THREE.Vector3;
  update: () => void;
  autoRotate: boolean;
  enabled: boolean;
};

export function GestureBridge() {
  const { camera, controls } = useThree();
  const dwell = useRef({ id: null as string | null, t: 0 });
  const ray = useRef(new THREE.Raycaster());

  useFrame((_, delta) => {
    const phase = useNav.getState().phase;
    if (phase === "boot") return;
    const g = useGesture.getState().consume();
    const orbit = controls as unknown as OrbitLike | undefined;
    if (!orbit) return;

    if (g.exit && phase !== "overview") {
      useNav.getState().returnOverview();
      dwell.current = { id: null, t: 0 };
      return;
    }
    if (phase === "transit") return;

    const moving = Math.abs(g.dx) + Math.abs(g.dy) + Math.abs(g.zoom) > 0.00015;
    if (moving) {
      orbit.autoRotate = false;
      _offset.copy(camera.position).sub(orbit.target);
      _sph.setFromVector3(_offset);
      _sph.theta -= g.dx * 2.6;
      _sph.phi = THREE.MathUtils.clamp(_sph.phi + g.dy * 2.1, 0.08, Math.PI - 0.08);
      _sph.radius = THREE.MathUtils.clamp(_sph.radius * (1 + g.zoom), 10, 260);
      _offset.setFromSpherical(_sph);
      camera.position.copy(orbit.target).add(_offset);
      camera.lookAt(orbit.target);
      orbit.update();
    }

    if (!g.point) {
      dwell.current = { id: null, t: 0 };
      if (useGesture.getState().dwellId) useGesture.getState().setDwellId(null);
      return;
    }

    _ndc.set(g.point.x, g.point.y);
    ray.current.setFromCamera(_ndc, camera);
    _origin.copy(ray.current.ray.origin);
    _dir.copy(ray.current.ray.direction);

    let bestId: string | null = null;
    let bestAlong = Infinity;
    for (const civ of CIVILIZATIONS) {
      _civ.set(...civ.position);
      const to = _civ.clone().sub(_origin);
      const along = to.dot(_dir);
      if (along < 2) continue;
      const closest = _origin.clone().addScaledVector(_dir, along);
      const d = closest.distanceTo(_civ);
      const hit = 3.4 * typeScale(civ.type) + 2.2;
      if (d < hit && along < bestAlong) {
        bestAlong = along;
        bestId = civ.id;
      }
    }

    if (bestId) {
      const tip = BY_ID[bestId];
      if (tip) {
        useNav.getState().setHover({
          id: bestId,
          x: (g.point.x * 0.5 + 0.5) * window.innerWidth,
          y: (-g.point.y * 0.5 + 0.5) * window.innerHeight,
        });
      }
      if (dwell.current.id === bestId) {
        dwell.current.t += Math.min(delta, 0.05);
        const p = Math.min(1, dwell.current.t / 0.72);
        useGesture.getState().setDwell(p);
        if (p >= 1 && phase !== "arrived") {
          useNav.getState().flyTo(bestId);
          dwell.current = { id: null, t: 0 };
          useGesture.getState().setDwell(0);
        }
      } else {
        dwell.current = { id: bestId, t: 0 };
        useGesture.getState().setDwell(0);
      }
      useGesture.getState().setDwellId(bestId);
    } else {
      dwell.current = { id: null, t: 0 };
      useGesture.getState().setDwellId(null);
      useGesture.getState().setDwell(0);
    }
  });

  return null;
}

export function FirstFramePing() {
  const once = useRef(false);
  useFrame(() => {
    if (once.current) return;
    once.current = true;
    useNav.getState().setCanvasReady(true);
  });
  return null;
}
