import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CELESTIAL_RADIUS } from "@/lib/civilizations";
import { sceneFocus } from "@/lib/scene-focus";
import { useShow } from "@/lib/show-store";
import { pointsGeometry, qualityTier, sparkMaterial } from "./geometry";
import { buildCosmicWeb } from "./radialWeb";

const VERT = /* glsl */ `
  attribute vec3 aPos;
  attribute vec3 aTan;
  attribute vec2 aScl;
  attribute vec3 aCol;
  attribute float aOp;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 wPos = aPos;
    vec3 tan = normalize(aTan);
    vec3 toCam = cameraPosition - wPos;
    vec3 across = cross(tan, toCam);
    float al = length(across);
    if (al < 0.0001) across = cross(tan, vec3(0.0, 1.0, 0.0));
    else across /= al;
    vec3 world = wPos + tan * position.x * aScl.x + across * position.y * aScl.y;
    vUv = position.xy * 2.0;
    vColor = aCol;
    vAlpha = aOp;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uDim;
  void main() {
    float r2 = dot(vUv, vUv);
    if (r2 > 1.0) discard;
    float g = exp(-r2 * 2.2);
    float a = g * vAlpha * uDim;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * g * uDim, a);
  }
`;


/**
 * Filament strokes fade with view depth: strokes that pass right next to the camera
 * (which read as long, hard bars slicing the screen) dissolve, and the far web
 * recedes into atmosphere instead of stacking into a flat mesh.
 */
function depthLineMaterial(color: string, opacity: number) {
  return new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying float vDepth;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uDim;
      varying float vDepth;
      void main() {
        float nearFade = smoothstep(2.5, 14.0, vDepth);
        float farFade = 1.0 - 0.62 * smoothstep(70.0, 210.0, vDepth);
        gl_FragColor = vec4(uColor, uOpacity * uDim * nearFade * farFade);
      }`,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uDim: { value: 1 },
    },
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
}

export function SplatFilaments() {
  const group = useRef<THREE.Group>(null);
  const q = qualityTier();
  const budget = q === "low" ? 16000 : 38000;

  const pack = useMemo(() => {
    const data = buildCosmicWeb(budget, 41);
    const pGeom = pointsGeometry(data.positions, data.colors, data.sizes);
    const pMat = sparkMaterial(q === "low" ? 0.58 : 0.72);
    const trunk = new THREE.BufferGeometry();
    trunk.setAttribute("position", new THREE.BufferAttribute(data.trunk, 3));
    const hair = new THREE.BufferGeometry();
    hair.setAttribute("position", new THREE.BufferAttribute(data.hair, 3));
    const base = new THREE.PlaneGeometry(1, 1);
    const vol = new THREE.InstancedBufferGeometry();
    vol.index = base.index;
    vol.setAttribute("position", base.attributes.position!);
    vol.setAttribute("aPos", new THREE.InstancedBufferAttribute(data.volPos, 3));
    vol.setAttribute("aTan", new THREE.InstancedBufferAttribute(data.volTan, 3));
    vol.setAttribute("aScl", new THREE.InstancedBufferAttribute(data.volScl, 2));
    vol.setAttribute("aCol", new THREE.InstancedBufferAttribute(data.volCol, 3));
    vol.setAttribute("aOp", new THREE.InstancedBufferAttribute(data.volOp, 1));
    vol.instanceCount = data.volCount;
    vol.boundingSphere = new THREE.Sphere(new THREE.Vector3(), CELESTIAL_RADIUS);
    const vMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      side: THREE.DoubleSide,
      uniforms: { uDim: { value: 1 } },
    });
    base.dispose();
    const trunkMat = depthLineMaterial("#5d9fbf", 0.17);
    const hairMat = depthLineMaterial("#3a6180", 0.085);
    return { pGeom, pMat, trunk, hair, vol, vMat, trunkMat, hairMat };
  }, [budget, q]);

  useEffect(
    () => () => {
      pack.pGeom.dispose();
      pack.pMat.dispose();
      pack.trunk.dispose();
      pack.hair.dispose();
      pack.vol.dispose();
      pack.vMat.dispose();
      pack.trunkMat.dispose();
      pack.hairMat.dispose();
    },
    [pack],
  );

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.001;
    const veil = useShow.getState().mode === "cinema" ? 0.2 : 1;
    const u = pack.vMat.uniforms.uDim;
    if (u) u.value += (sceneFocus.dim * veil - u.value) * 0.08;
    const pu = pack.pMat.uniforms.uDim;
    if (pu) pu.value += (sceneFocus.dim * veil - pu.value) * 0.08;
    // Lines keep their cinema weight (no veil) but follow focus dimming.
    for (const m of [pack.trunkMat, pack.hairMat]) {
      const d = m.uniforms.uDim;
      if (d) d.value += (sceneFocus.dim - d.value) * 0.08;
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={pack.vol} material={pack.vMat} frustumCulled={false} />
      <lineSegments geometry={pack.trunk} material={pack.trunkMat} frustumCulled={false} />
      <lineSegments geometry={pack.hair} material={pack.hairMat} frustumCulled={false} />
      <points geometry={pack.pGeom} material={pack.pMat} frustumCulled={false} />
    </group>
  );
}
