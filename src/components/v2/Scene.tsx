"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";

const THEME = {
  dark: { accent: "#2f7df4", dots: "#9cc2ff", dotOpacity: 0.8, wire: 0.12, line: 0.55 },
  light: { accent: "#1d4ed8", dots: "#1e3a8a", dotOpacity: 0.65, wire: 0.2, line: 0.6 },
};

function fibonacciSphere(n: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius));
  }
  return pts;
}

function Globe({ reduced, dark }: { reduced: boolean; dark: boolean }) {
  const t = dark ? THEME.dark : THEME.light;
  const group = useRef<THREE.Group>(null);
  const radius = 1.6;

  const dots = useMemo(() => {
    const pts = fibonacciSphere(700, radius);
    const arr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => p.toArray(arr, i * 3));
    return arr;
  }, []);

  const nodes = useMemo(() => fibonacciSphere(14, radius), []);

  const arcs = useMemo(() => {
    const out: { start: THREE.Vector3; end: THREE.Vector3; mid: THREE.Vector3 }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const b = nodes[(i * 5 + 3) % nodes.length];
      if (a === b) continue;
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(radius + a.distanceTo(b) * 0.45);
      out.push({ start: a, end: b, mid });
    }
    return out;
  }, [nodes]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const speed = reduced ? 0.03 : 0.12;
    group.current.rotation.y += delta * speed;
    const targetX = reduced ? 0.25 : 0.25 + state.pointer.y * 0.25;
    const targetY = reduced ? 0 : state.pointer.x * 0.35;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
    group.current.position.x += (targetY * 0.3 - group.current.position.x) * 0.04;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[radius * 0.985, 3]} />
        <meshBasicMaterial color={t.accent} wireframe transparent opacity={t.wire} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dots, 3]} />
        </bufferGeometry>
        <pointsMaterial color={t.dots} size={0.022} sizeAttenuation transparent opacity={t.dotOpacity} />
      </points>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color={t.accent} />
        </mesh>
      ))}
      {arcs.map((a, i) => (
        <QuadraticBezierLine
          key={i}
          start={a.start}
          end={a.end}
          mid={a.mid}
          color={t.accent}
          lineWidth={1}
          transparent
          opacity={t.line}
        />
      ))}
    </group>
  );
}

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// The globe is decoration: if WebGL is missing or the context is lost, render
// nothing instead of letting the error take down the whole page.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useDarkClass() {
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  );
  useEffect(() => {
    const el = document.documentElement;
    const update = () => setDark(el.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

export default function Scene() {
  const dark = useDarkClass();
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => setSupported(webglAvailable()), []);
  if (!supported) return null;
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <SceneBoundary>
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        aria-hidden="true"
      >
        <Globe reduced={reduced} dark={dark} />
      </Canvas>
    </SceneBoundary>
  );
}
