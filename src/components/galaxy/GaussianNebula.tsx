import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { CosmicWeb } from "./CosmicWeb";
import { CosmicWebV4 } from "./CosmicWebV4";

/** 宇宙脉络. Dev-only `?web=v4` renders the previous cellular web for A/B at the same camera. */
const WEB_V4 = import.meta.env.DEV && typeof window !== "undefined" && new URLSearchParams(window.location.search).get("web") === "v4";

export function GaussianNebula() {
  return WEB_V4 ? <CosmicWebV4 /> : <CosmicWeb />;
}

export function AtmosphereShell({ radius = 84 }: { radius?: number }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
        vertexShader: /* glsl */ `
          varying vec3 vN;
          varying vec3 vW;
          void main() {
            vN = normalize(normalMatrix * normal);
            vec4 w = modelMatrix * vec4(position, 1.0);
            vW = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vN;
          varying vec3 vW;
          void main() {
            vec3 V = normalize(cameraPosition - vW);
            float f = pow(1.0 - abs(dot(normalize(vN), V)), 2.8);
            float h = clamp(vW.y / 90.0 * 0.5 + 0.5, 0.0, 1.0);
            vec3 col = mix(vec3(0.18, 0.48, 0.78), vec3(0.42, 0.78, 0.95), h);
            gl_FragColor = vec4(col, f * 0.28);
          }
        `,
      }),
    [],
  );

  useEffect(() => () => mat.dispose(), [mat]);

  return (
    <mesh>
      <sphereGeometry args={[radius, 64, 48]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
}

export function HoloLattice({ radius, opacity = 0.045 }: { radius: number; opacity?: number }) {
  return (
    <mesh>
      <icosahedronGeometry args={[radius, 1]} />
      <meshBasicMaterial
        color="#5aa2bd"
        wireframe
        transparent
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
