import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type HelmMode = "hold" | "jump" | "storm";

const MODE_TINT: Record<HelmMode, { core: string; ring: string; orbit: string; node: string; spin: number }> = {
  hold: { core: "#e2ecf1", ring: "#e2a463", orbit: "#d0dee6", node: "#fbe8cc", spin: 0.45 },
  jump: { core: "#f7d3a2", ring: "#e2a463", orbit: "#f2c58d", node: "#ffe6c2", spin: 1.35 },
  storm: { core: "#9ec8d8", ring: "#6ec8ff", orbit: "#b8d4e0", node: "#d0eef7", spin: 0.85 },
};

function AxisCross({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.55, 0.008, 0.008]} />
        <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.55} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.008, 1.15, 0.008]} />
        <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.45} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.008, 0.008, 1.55]} />
        <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function TickRing({ radius, color, count = 24 }: { radius: number; color: string; count?: number }) {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        const major = i % 6 === 0;
        const r0 = radius;
        const r1 = radius + (major ? 0.07 : 0.035);
        const x0 = Math.cos(a) * r0;
        const z0 = Math.sin(a) * r0;
        const x1 = Math.cos(a) * r1;
        const z1 = Math.sin(a) * r1;
        return (
          <mesh key={i} position={[(x0 + x1) / 2, 0, (z0 + z1) / 2]} rotation={[0, -a, 0]}>
            <boxGeometry args={[major ? 0.012 : 0.008, 0.008, major ? 0.07 : 0.035]} />
            <meshBasicMaterial color={color} toneMapped={false} transparent opacity={major ? 0.9 : 0.45} />
          </mesh>
        );
      })}
    </group>
  );
}

function Core({ mode }: { mode: HelmMode }) {
  const spin = useRef<THREE.Group>(null);
  const slow = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Group>(null);
  const node = useRef<THREE.Mesh>(null);
  const tint = MODE_TINT[mode];
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    const mul = MODE_TINT[mode].spin;
    if (spin.current) spin.current.rotation.z += dt * mul;
    if (slow.current) {
      slow.current.rotation.y += dt * (0.18 + mul * 0.08);
      slow.current.rotation.x = Math.sin(t * 0.3) * 0.22;
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.12;
      shell.current.rotation.z = Math.sin(t * 0.45) * 0.08;
    }
    if (node.current) {
      const r = mode === "jump" ? 1.18 : 1.05;
      node.current.position.set(Math.cos(t * 0.9 * mul) * r, Math.sin(t * 0.9) * 0.28, Math.sin(t * 0.9 * mul) * r);
    }
  });
  return (
    <>
      <AxisCross color={tint.orbit} />
      <group ref={shell}>
        <mesh>
          <octahedronGeometry args={[0.72, 0]} />
          <meshBasicMaterial color={tint.orbit} wireframe toneMapped={false} transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[0.9, 0.3, 0.15]}>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshBasicMaterial color={tint.core} wireframe toneMapped={false} transparent opacity={0.28} />
        </mesh>
      </group>
      <group ref={slow}>
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshBasicMaterial color={tint.core} wireframe toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[0.78, 0.01, 6, 48, Math.PI * 1.55]} />
          <meshBasicMaterial color={tint.ring} toneMapped={false} />
        </mesh>
        <mesh rotation={[0.2, 0.8, 0.4]}>
          <torusGeometry args={[0.96, 0.007, 6, 56, Math.PI * 1.25]} />
          <meshBasicMaterial color={tint.orbit} toneMapped={false} />
        </mesh>
        <mesh rotation={[1.1, -0.4, 0.6]}>
          <torusGeometry args={[1.12, 0.005, 6, 64, Math.PI * 0.95]} />
          <meshBasicMaterial color={tint.orbit} toneMapped={false} transparent opacity={0.55} />
        </mesh>
        <TickRing radius={0.78} color={tint.ring} count={36} />
      </group>
      <group ref={spin}>
        <mesh ref={node}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshBasicMaterial color={tint.node} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
}

export function HoloWell({ mode = "hold" }: { mode?: HelmMode }) {
  return (
    <Canvas className="cine-holo" gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0.12, 3.05], fov: 34 }}>
      <Core mode={mode} />
    </Canvas>
  );
}
